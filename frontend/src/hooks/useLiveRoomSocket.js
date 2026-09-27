import { useEffect, useRef, useState } from "react";

const getWebSocketUrl = () => {
    return (
        import.meta.env.VITE_LIVE_ROOM_WS_URL ||
        `ws://${window.location.hostname}:8000/live-room`
    );
};

const useLiveRoomSocket = () => {
    const socketRef = useRef(null);
    const [connectionStatus, setConnectionStatus] = useState("disconnected");
    const [events, setEvents] = useState([]);
    const [senderId, setSenderId] = useState("");

    useEffect(() => {
        const socket = new WebSocket(getWebSocketUrl());

        socketRef.current = socket;
        setConnectionStatus("connecting");

        socket.addEventListener("open", () => {
            setConnectionStatus("connected");
        });

        socket.addEventListener("message", (event) => {
            try {
                const message = JSON.parse(event.data);

                if (message.type === "connection.ready") {
                    setSenderId(message.senderId);
                }

                setEvents((previousEvents) => [
                    message,
                    ...previousEvents,
                ]);
            } catch {
                console.error("Received invalid WebSocket message");
            }
        });

        socket.addEventListener("close", () => {
            console.log("WebSocket closed", socket.readyState);
            setConnectionStatus("disconnected");
        });

        socket.addEventListener("error", () => {
            setConnectionStatus("error");
        });

        return () => {
            console.log("Cleanup closing WebSocket:", socket.readyState);
            socket.close();
            socketRef.current = null;
        };
    }, []);

    const sendMessage = (message) => {
        const socket = socketRef.current;

        if (!socket || socket.readyState !== WebSocket.OPEN) {
            return false;
        }

        socket.send(JSON.stringify(message));
        return true;
    };

    const createRoom = () => {
        return sendMessage({
            type: "room.create",
        });
    };

    const joinRoom = (roomCode) => {
        return sendMessage({
            type: "room.join",
            roomCode,
        });
    };

    const sendText = (text) => {
        return sendMessage({
            type: "room.text",
            text,
        });
    };

    const leaveRoom = () => {
        return sendMessage({
            type: "room.leave",
        });
    };

    return {
        connectionStatus,
        events,
        senderId,
        createRoom,
        joinRoom,
        sendText,
        leaveRoom,
    };
};

export default useLiveRoomSocket;