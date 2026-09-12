class ApiResponse {
    constructor(status, message, content) {
        this.status = status;
        this.message = message;
        this.content = content;
    }
}

export default ApiResponse;