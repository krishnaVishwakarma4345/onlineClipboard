import { useEffect, useState } from "react";
import useLiveRoomSocket from "../hooks/useLiveRoomSocket.js";

const LiveClipboard = () => {
    const [screen, setScreen] = useState("options");
    const [roomCode, setRoomCode] = useState("");
    const [joinCode, setJoinCode] = useState("");
    const [text, setText] = useState("");
    const [messages, setMessages] = useState([]);
    const [error, setError] = useState("");

    const {
        connectionStatus,
        events,
        createRoom,
        joinRoom,
        sendText,
        leaveRoom,
    } = useLiveRoomSocket();

    useEffect(() => {
        const latestEvent = events[0];

        if (!latestEvent) {
            return;
        }

        if (latestEvent.type === "room.created") {
            setRoomCode(latestEvent.roomCode);
            setScreen("room");
            setError("");
        }

        if (latestEvent.type === "room.joined") {
            setRoomCode(latestEvent.roomCode);
            setScreen("room");
            setError("");
        }

        if (latestEvent.type === "room.text") {
            setMessages((previousMessages) => [
                latestEvent,
                ...previousMessages,
            ]);
        }

        if (latestEvent.type === "room.file") {
            setMessages((previousMessages) => [
                latestEvent,
                ...previousMessages,
            ]);
        }

        if (latestEvent.type === "room.error") {
            setError(latestEvent.message);
        }
    }, [events]);

    const handleCreateRoom = () => {
        setError("");
        createRoom();
    };

    const handleJoinRoom = (event) => {
        event.preventDefault();

        if (!/^\d{6}$/.test(joinCode)) {
            setError("Enter a six-digit room code");
            return;
        }

        setError("");
        joinRoom(joinCode);
    };

    const handleSendText = (event) => {
        event.preventDefault();

        if (!text.trim()) {
            return;
        }

        sendText(text);
        setText("");
    };

    const handleFileUpload = async (file) => {
        if (!roomCode) {
            setError("Join a room before uploading a file");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        try {
            const response = await fetch(
                `http://192.168.31.145:8000/api/live-rooms/${roomCode}/files`,
                {
                    method: "POST",
                    body: formData,
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Unable to upload file"
                );
            }
        } catch (uploadError) {
            setError(uploadError.message);
        }
    };

    const handleLeaveRoom = () => {
        leaveRoom();
        setScreen("options");
        setRoomCode("");
        setMessages([]);
        setError("");
    }

    return (
        <main className="min-h-lvh bg-slate-950 px-4 py-12 text-slate-100 sm:px-8">
            <div className="mx-auto max-w-3xl">
                <header className="mb-8">
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-400">
                        Live Clipboard
                    </p>
                    <h1 className="mt-2 text-4xl font-black tracking-tight sm:text-5xl">
                        Share in real time.
                    </h1>
                    <p className="mt-4 max-w-2xl text-slate-400">
                        Create a room or join one with a six-digit code to share text and files with everyone connected.
                    </p>
                    <p className="mt-3 text-sm text-slate-500">
                        Connection: <span className="text-cyan-300">{connectionStatus}</span>
                    </p>
                </header>

                {screen === "options" && (
                    <section className="grid gap-6 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg shadow-slate-950/30 sm:grid-cols-2 sm:p-8">
                        <div>
                            <h2 className="text-2xl font-bold">Create a room</h2>
                            <p className="mt-2 text-sm leading-6 text-slate-400">
                                Start a new room and share the generated code with others.
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={handleCreateRoom}
                            disabled={connectionStatus !== "connected"}
                            className="self-center rounded-md bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Create Room
                        </button>

                        <div className="border-t border-slate-800 pt-6 sm:col-span-2">
                            <h2 className="text-2xl font-bold">Join a room</h2>
                            <p className="mt-2 text-sm leading-6 text-slate-400">
                                Enter the six-digit code shared by the room creator.
                            </p>
                        </div>

                        <form onSubmit={handleJoinRoom} className="flex gap-3 sm:col-span-2">
                            <input
                                value={joinCode}
                                onChange={(event) =>
                                    setJoinCode(
                                        event.target.value
                                            .replace(/\D/g, "")
                                            .slice(0, 6)
                                    )
                                }
                                placeholder="123456"
                                inputMode="numeric"
                                maxLength={6}
                                className="min-w-0 flex-1 rounded-md border border-slate-700 bg-slate-950 p-3 text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                            />
                            <button
                                type="submit"
                                disabled={connectionStatus !== "connected"}
                                className="rounded-md bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Join Room
                            </button>
                        </form>
                    </section>
                )}

                {screen === "room" && (
                    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg shadow-slate-950/30 sm:p-8">
                        <div className="flex flex-col justify-between gap-3 border-b border-slate-800 pb-6 sm:flex-row sm:items-center">
                            <div>
                                <p className="text-sm text-slate-400">Room code</p>
                                <h2 className="mt-1 text-3xl font-black tracking-widest text-cyan-400">{roomCode}</h2>
                            </div>
                            <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-sm text-emerald-300">
                                Connected
                            </span>
                        </div>

                        <form onSubmit={handleSendText} className="mt-6">
                            <textarea
                                value={text}
                                onChange={(event) => setText(event.target.value)}
                                placeholder="Write a message for the room..."
                                rows={5}
                                className="w-full resize-y rounded-md border border-slate-700 bg-slate-950 p-3 text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                            />
                            <div className="mt-3 flex flex-wrap gap-3">
                                <button
                                    type="submit"
                                    className="rounded-md bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
                                >
                                    Send Text
                                </button>
                                <label className="cursor-pointer rounded-md border border-slate-700 px-5 py-3 font-semibold text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300">
                                    Upload File
                                    <input
                                        type="file"
                                        className="sr-only"
                                        onChange={(event) => {
                                            const file = event.target.files[0];

                                            if (file) {
                                                handleFileUpload(file);
                                            }

                                            event.target.value = "";
                                        }}
                                    />
                                </label>
                                <button
                                    type="button"
                                    className="ml-auto rounded-md border border-slate-700 px-5 py-3 font-semibold text-slate-200 transition hover:border-red-400 hover:text-red-300"
                                    onClick={handleLeaveRoom}
                                >
                                    Leave Room
                                </button>
                            </div>
                        </form>

                        <div className="mt-8 space-y-3">
                            {messages.length === 0 && (
                                <p className="rounded-md border border-dashed border-slate-700 p-6 text-center text-sm text-slate-500">
                                    Messages and shared files will appear here.
                                </p>
                            )}

                            {messages.map((message, index) => (
                                <article
                                    key={`${message.sentAt || message.uploadedAt}-${index}`}
                                    className="rounded-md border border-slate-800 bg-slate-950 p-4"
                                >
                                    {message.type === "room.text" && (
                                        <p className="whitespace-pre-wrap text-slate-200">{message.text}</p>
                                    )}

                                    {message.type === "room.file" && (
                                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                            <div>
                                                <p className="font-semibold text-slate-200">{message.fileName}</p>
                                                <p className="mt-1 text-sm text-slate-500">{message.mimeType}</p>
                                            </div>
                                            <a
                                                href={message.fileUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                                download={message.fileName}
                                                className="rounded-md bg-cyan-400 px-4 py-2 text-center font-semibold text-slate-950 transition hover:bg-cyan-300"
                                            >
                                                Download
                                            </a>
                                        </div>
                                    )}

                                    <small className="mt-3 block text-xs text-slate-500">
                                        {message.sentAt || message.uploadedAt}
                                    </small>
                                </article>
                            ))}
                        </div>
                    </section>
                )}

                {error && (
                    <p className="mt-4 rounded-md border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-300">
                        {error}
                    </p>
                )}
            </div>
        </main>
    );
};

export default LiveClipboard;