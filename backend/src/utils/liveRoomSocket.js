import { WebSocket } from "ws";

const sendToSocket = (socket, message) => {
    if (socket.readyState !== WebSocket.OPEN) {
        return;
    }

    socket.send(JSON.stringify(message));
};

const broadcastToRoom = (roomMembers, message) => {
    for (const socket of roomMembers) {
        sendToSocket(socket, message);
    }
};

export {
    sendToSocket,
    broadcastToRoom,
};