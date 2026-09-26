const rooms = new Map();
const socketRooms = new Map();

const generateRoomCode = () => {
    let roomCode;

    do {
        roomCode = Math.floor(100000 + Math.random() * 900000).toString();
    } while (rooms.has(roomCode));

    return roomCode;
};

const createRoom = (socket) => {
    leaveRoom(socket);
    const roomCode = generateRoomCode();

    rooms.set(roomCode, new Set([socket]));
    socketRooms.set(socket, roomCode);

    return roomCode;
};

const joinRoom = (socket, roomCode) => {

    const room = rooms.get(roomCode);
    
    if (!room) {
        return false;
    }
    leaveRoom(socket);

    room.add(socket);
    socketRooms.set(socket, roomCode);

    return true;
};

const leaveRoom = (socket) => {
    const roomCode = socketRooms.get(socket);

    if (!roomCode) {
        return;
    }

    const room = rooms.get(roomCode);

    if (room) {
        room.delete(socket);

        if (room.size === 0) {
            rooms.delete(roomCode);
        }
    }

    socketRooms.delete(socket);
};

const getSocketRoom = (socket) => {
    return socketRooms.get(socket);
};

const getRoomMembers = (roomCode) => {
    return rooms.get(roomCode) || new Set();
};

const isRoomAvailable = (roomCode) => {
    return rooms.has(roomCode);
};

export {
    createRoom,
    joinRoom,
    leaveRoom,
    getSocketRoom,
    getRoomMembers,
    isRoomAvailable,
};