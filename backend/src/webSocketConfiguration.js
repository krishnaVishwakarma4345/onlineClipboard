import crypto from "crypto";
import { WebSocketServer } from "ws";
import { createServer } from "http";
import app from "./app.js";
import {
    createRoom,
    joinRoom,
    leaveRoom,
    getSocketRoom,
    getRoomMembers,
} from "./services/liveRoomManager.js";
import { sendToSocket, broadcastToRoom } from "./utils/liveRoomSocket.js";

const httpServer = createServer(app);

const webSocketServer = new WebSocketServer({
    server: httpServer,
    path: "/live-room",
});

webSocketServer.on("connection", (socket) => {
    const senderId = crypto.randomUUID();

    sendToSocket(socket, {
        type: "connection.ready",
        senderId,
    });

    socket.on("message", (rawMessage) => {
        try {
            const message = JSON.parse(rawMessage.toString());

            if (message.type === "room.create") {
                const roomCode = createRoom(socket);

                sendToSocket(socket, {
                    type: "room.created",
                    roomCode,
                    senderId,
                });

                return;
            }

            if (message.type === "room.join") {
                const roomCode = String(message.roomCode);

                if (!/^\d{6}$/.test(roomCode)) {
                    sendToSocket(socket, {
                        type: "room.error",
                        message: "Room code must contain six digits",
                    });

                    return;
                }

                const joined = joinRoom(socket, roomCode);

                if (!joined) {
                    sendToSocket(socket, {
                        type: "room.error",
                        message: "Room not found",
                    });

                    return;
                }

                sendToSocket(socket, {
                    type: "room.joined",
                    roomCode,
                    senderId,
                });

                const roomMembers = getRoomMembers(roomCode);

                broadcastToRoom(roomMembers, {
                    type: "room.userJoined",
                    senderId,
                    roomCode,
                    joinedAt: new Date().toISOString(),
                });

                return;
            }

            if (message.type === "room.text") {
                const roomCode = getSocketRoom(socket);

                if (!roomCode) {
                    sendToSocket(socket, {
                        type: "room.error",
                        message: "You must join a room first",
                    });

                    return;
                }

                const text = String(message.text || "").trim();

                if (!text) {
                    sendToSocket(socket, {
                        type: "room.error",
                        message: "Text cannot be empty",
                    });

                    return;
                }

                const roomMembers = getRoomMembers(roomCode);

                broadcastToRoom(roomMembers, {
                    type: "room.text",
                    senderId,
                    text,
                    sentAt: new Date().toISOString(),
                });

                return;
            }

            if (message.type === "room.leave") {
                leaveRoom(socket);

                sendToSocket(socket, {
                    type: "room.left",
                });

                return;
            }

            sendToSocket(socket, {
                type: "room.error",
                message: "Unknown message type",
            });
        } catch {
            sendToSocket(socket, {
                type: "room.error",
                message: "Invalid JSON message",
            });
        }
    });

    socket.on("close", () => {
        const roomCode = getSocketRoom(socket);

        leaveRoom(socket);

        if (roomCode) {
            const roomMembers = getRoomMembers(roomCode);

            broadcastToRoom(roomMembers, {
                type: "room.userLeft",
                senderId,
                roomCode,
                leftAt: new Date().toISOString(),
            });
        }
    });

    socket.on("error", () => {
        leaveRoom(socket);
    });
});

export { httpServer, webSocketServer };