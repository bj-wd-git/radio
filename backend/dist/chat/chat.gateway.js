"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatGateway = void 0;
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
const common_1 = require("@nestjs/common");
const chat_service_1 = require("./chat.service");
const stations_service_1 = require("../stations/stations.service");
let ChatGateway = class ChatGateway {
    constructor(chatService, stationsService) {
        this.chatService = chatService;
        this.stationsService = stationsService;
    }
    handleConnection(client) {
        console.log(`Client connected: ${client.id}`);
    }
    handleDisconnect(client) {
        console.log(`Client disconnected: ${client.id}`);
    }
    async handleJoinStation(client, data) {
        client.join(`station_${data.stationId}`);
        const station = await this.stationsService.findOne(data.stationId);
        this.server.to(`station_${data.stationId}`).emit('user_joined', {
            stationId: data.stationId,
            listenerCount: station.listenerCount + 1,
        });
    }
    async handleLeaveStation(client, data) {
        client.leave(`station_${data.stationId}`);
        const station = await this.stationsService.findOne(data.stationId);
        const newCount = Math.max(0, station.listenerCount - 1);
        await this.stationsService.updateListenerCount(data.stationId, newCount);
        this.server.to(`station_${data.stationId}`).emit('user_left', {
            stationId: data.stationId,
            listenerCount: newCount,
        });
    }
    async handleChatMessage(client, data) {
        try {
            const chatMessage = await this.chatService.create({
                stationId: data.stationId,
                userId: data.userId,
                message: data.message,
            });
            const messages = await this.chatService.findByStation(data.stationId, 100);
            const fullMessage = messages.find(m => m.id === chatMessage.id);
            if (fullMessage) {
                this.server.to(`station_${data.stationId}`).emit('chat_message', {
                    id: fullMessage.id,
                    message: fullMessage.message,
                    userId: fullMessage.userId,
                    stationId: fullMessage.stationId,
                    createdAt: fullMessage.createdAt,
                    user: fullMessage.user ? {
                        id: fullMessage.user.id,
                        username: fullMessage.user.username,
                        displayName: fullMessage.user.displayName,
                    } : {
                        id: data.userId,
                        username: 'Unknown',
                        displayName: 'Unknown User',
                    },
                });
            }
        }
        catch (error) {
            console.error('Error handling chat message:', error);
            client.emit('error', { message: 'Failed to send message' });
        }
    }
    async handleGetChatHistory(client, data) {
        const messages = await this.chatService.findByStation(data.stationId);
        client.emit('chat_history', messages);
    }
};
exports.ChatGateway = ChatGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], ChatGateway.prototype, "server", void 0);
__decorate([
    (0, websockets_1.SubscribeMessage)('join_station'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", Promise)
], ChatGateway.prototype, "handleJoinStation", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('leave_station'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", Promise)
], ChatGateway.prototype, "handleLeaveStation", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('chat_message'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", Promise)
], ChatGateway.prototype, "handleChatMessage", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('get_chat_history'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", Promise)
], ChatGateway.prototype, "handleGetChatHistory", null);
exports.ChatGateway = ChatGateway = __decorate([
    (0, websockets_1.WebSocketGateway)({
        cors: {
            origin: true,
            credentials: true,
        },
    }),
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [chat_service_1.ChatService,
        stations_service_1.StationsService])
], ChatGateway);
//# sourceMappingURL=chat.gateway.js.map