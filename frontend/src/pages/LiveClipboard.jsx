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
                `${import.meta.env.VITE_API_URL}/api/live-rooms/${roomCode}/files`,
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
        <main className="min-h-lvh bg-[#061a1a] px-4 py-12 text-[#ecfdf5] sm:px-8">
            <div className="mx-auto max-w-3xl">
                <header className="mb-8">
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-300">
                        Live Clipboard
                    </p>
                    <h1 className="mt-2 text-4xl font-black tracking-tight sm:text-5xl">
                        Share in real time.
                    </h1>
                    <p className="mt-4 max-w-2xl text-[#9cc9c1]">
                        Create a room or join one with a six-digit code to share text and files with everyone connected.
                    </p>
                    <p className="mt-3 text-sm text-[#6f9f97]">
                        Connection: <span className="text-teal-200">{connectionStatus}</span>
                    </p>
                </header>

                {screen === "options" && (
                    <section className="grid gap-6 rounded-2xl border border-[#24514d] bg-[#102b2b] p-6 shadow-lg shadow-[#061a1a]/30 sm:grid-cols-2 sm:p-8">
                        <div>
                            <h2 className="text-2xl font-bold">Create a room</h2>
                            <p className="mt-2 text-sm leading-6 text-[#9cc9c1]">
                                Start a new room and share the generated code with others.
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={handleCreateRoom}
                            disabled={connectionStatus !== "connected"}
                            className="self-center rounded-md bg-teal-300 px-5 py-3 font-semibold text-[#061a1a] transition hover:bg-teal-200 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Create Room
                        </button>

                        <div className="border-t border-[#24514d] pt-6 sm:col-span-2">
                            <h2 className="text-2xl font-bold">Join a room</h2>
                            <p className="mt-2 text-sm leading-6 text-[#9cc9c1]">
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
                                className="min-w-0 flex-1 rounded-md border border-[#35615c] bg-[#061a1a] p-3 text-[#ecfdf5] placeholder:text-[#6f9f97] focus:border-teal-300 focus:outline-none"
                            />
                            <button
                                type="submit"
                                disabled={connectionStatus !== "connected"}
                                className="rounded-md bg-teal-300 px-5 py-3 font-semibold text-[#061a1a] transition hover:bg-teal-200 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Join Room
                            </button>
                        </form>
                    </section>
                )}

                {screen === "room" && (
                    <section className="rounded-2xl border border-[#24514d] bg-[#102b2b] p-6 shadow-lg shadow-[#061a1a]/30 sm:p-8">
                        <div className="flex flex-col justify-between gap-3 border-b border-[#24514d] pb-6 sm:flex-row sm:items-center">
                            <div>
                                <p className="text-sm text-[#9cc9c1]">Room code</p>
                                <h2 className="mt-1 text-3xl font-black tracking-widest text-teal-300">{roomCode}</h2>
                            </div>
                            <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-sm text-amber-200">
                                Connected
                            </span>
                        </div>

                        <form onSubmit={handleSendText} className="mt-6">
                            <textarea
                                value={text}
                                onChange={(event) => setText(event.target.value)}
                                placeholder="Write a message for the room..."
                                rows={5}
                                className="w-full resize-y rounded-md border border-[#35615c] bg-[#061a1a] p-3 text-[#ecfdf5] placeholder:text-[#6f9f97] focus:border-teal-300 focus:outline-none"
                            />
                            <div className="mt-3 flex flex-wrap gap-3">
                                <button
                                    type="submit"
                                    className="rounded-md bg-teal-300 px-5 py-3 font-semibold text-[#061a1a] transition hover:bg-teal-200"
                                >
                                    Send Text
                                </button>
                                <label className="cursor-pointer rounded-md border border-[#35615c] px-5 py-3 font-semibold text-[#d1fae5] transition hover:border-teal-300 hover:text-teal-200">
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
                                    className="ml-auto rounded-md border border-[#35615c] px-5 py-3 font-semibold text-[#d1fae5] transition hover:border-red-400 hover:text-red-300"
                                    onClick={handleLeaveRoom}
                                >
                                    Leave Room
                                </button>
                            </div>
                        </form>

                        <div className="mt-8 space-y-3">
                            {messages.length === 0 && (
                                <p className="rounded-md border border-dashed border-[#35615c] p-6 text-center text-sm text-[#6f9f97]">
                                    Messages and shared files will appear here.
                                </p>
                            )}

                            {messages.map((message, index) => (
                                <article
                                    key={`${message.sentAt || message.uploadedAt}-${index}`}
                                    className="rounded-md border border-[#24514d] bg-[#061a1a] p-4"
                                >
                                    {message.type === "room.text" && (
                                        <p className="whitespace-pre-wrap text-[#d1fae5]">{message.text}</p>
                                    )}

                                    {message.type === "room.file" && (
                                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                            <div>
                                                <p className="font-semibold text-[#d1fae5]">{message.fileName}</p>
                                                <p className="mt-1 text-sm text-[#6f9f97]">{message.mimeType}</p>
                                            </div>
                                            <a
                                                href={message.fileUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                                download={message.fileName}
                                                className="rounded-md bg-teal-300 px-4 py-2 text-center font-semibold text-[#061a1a] transition hover:bg-teal-200"
                                            >
                                                Download
                                            </a>
                                        </div>
                                    )}

                                    <small className="mt-3 block text-xs text-[#6f9f97]">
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