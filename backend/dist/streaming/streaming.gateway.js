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
exports.StreamingGateway = void 0;
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
const common_1 = require("@nestjs/common");
const stations_service_1 = require("../stations/stations.service");
let StreamingGateway = class StreamingGateway {
    constructor(stationsService) {
        this.stationsService = stationsService;
        this.publishers = new Map();
        this.listeners = new Map();
    }
    handleConnection(client) {
        console.log(`Streaming client connected: ${client.id}`);
    }
    handleDisconnect(client) {
        console.log(`Streaming client disconnected: ${client.id}`);
        for (const [stationId, socketId] of this.publishers.entries()) {
            if (socketId === client.id) {
                this.publishers.delete(stationId);
                this.server.to(`station_${stationId}`).emit('publisher_left');
                break;
            }
        }
        for (const [stationId, socketIds] of this.listeners.entries()) {
            if (socketIds.has(client.id)) {
                socketIds.delete(client.id);
                this.stationsService.updateListenerCount(stationId, socketIds.size);
                const publisherSocketId = this.publishers.get(stationId);
                if (publisherSocketId) {
                    this.server.to(publisherSocketId).emit('listener_disconnected', {
                        socketId: client.id,
                    });
                    console.log(`Notified publisher ${publisherSocketId} about listener ${client.id} disconnect`);
                }
                break;
            }
        }
    }
    async handlePublish(client, data) {
        const station = await this.stationsService.findOne(data.stationId);
        if (station.streamKey !== data.streamKey) {
            client.emit('error', { message: 'Invalid stream key' });
            return;
        }
        this.publishers.set(data.stationId, client.id);
        client.join(`station_${data.stationId}`);
        client.emit('publisher_ready');
    }
    async handleSubscribe(client, data) {
        const station = await this.stationsService.findOne(data.stationId);
        if (!station.isLive) {
            client.emit('error', { message: 'Station is not live' });
            return;
        }
        if (!this.listeners.has(data.stationId)) {
            this.listeners.set(data.stationId, new Set());
        }
        this.listeners.get(data.stationId).add(client.id);
        client.join(`station_${data.stationId}`);
        const listenerCount = this.listeners.get(data.stationId).size;
        await this.stationsService.updateListenerCount(data.stationId, listenerCount);
        client.emit('subscriber_ready');
    }
    handleOffer(client, data) {
        const publisherSocketId = this.publishers.get(data.stationId);
        if (publisherSocketId) {
            console.log(`Forwarding offer from listener ${client.id} to publisher ${publisherSocketId}`);
            this.server.to(publisherSocketId).emit('offer', {
                offer: data.offer,
                socketId: client.id,
            });
        }
        else {
            console.log(`No publisher found for station ${data.stationId}`);
            client.emit('error', { message: 'No active publisher for this station' });
        }
    }
    handleAnswer(client, data) {
        this.server.to(data.socketId).emit('answer', {
            answer: data.answer,
        });
    }
    handleIceCandidate(client, data) {
        const publisherSocketId = this.publishers.get(data.stationId);
        const isPublisher = publisherSocketId === client.id;
        if (isPublisher) {
            if (data.targetSocketId) {
                this.server.to(data.targetSocketId).emit('ice-candidate', {
                    candidate: data.candidate,
                });
                console.log(`Forwarding ICE candidate from publisher to listener ${data.targetSocketId}`);
            }
            else {
                client.to(`station_${data.stationId}`).emit('ice-candidate', {
                    candidate: data.candidate,
                });
            }
        }
        else {
            if (publisherSocketId) {
                this.server.to(publisherSocketId).emit('ice-candidate', {
                    candidate: data.candidate,
                    socketId: client.id,
                });
                console.log(`Forwarding ICE candidate from listener ${client.id} to publisher`);
            }
        }
    }
};
exports.StreamingGateway = StreamingGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], StreamingGateway.prototype, "server", void 0);
__decorate([
    (0, websockets_1.SubscribeMessage)('publish'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", Promise)
], StreamingGateway.prototype, "handlePublish", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('subscribe'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", Promise)
], StreamingGateway.prototype, "handleSubscribe", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('offer'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], StreamingGateway.prototype, "handleOffer", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('answer'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], StreamingGateway.prototype, "handleAnswer", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('ice-candidate'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], StreamingGateway.prototype, "handleIceCandidate", null);
exports.StreamingGateway = StreamingGateway = __decorate([
    (0, websockets_1.WebSocketGateway)({
        namespace: '/streaming',
        cors: {
            origin: true,
            credentials: true,
        },
    }),
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [stations_service_1.StationsService])
], StreamingGateway);
//# sourceMappingURL=streaming.gateway.js.map