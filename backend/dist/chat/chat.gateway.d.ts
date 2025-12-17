import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service';
import { StationsService } from '../stations/stations.service';
export declare class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
    private chatService;
    private stationsService;
    server: Server;
    constructor(chatService: ChatService, stationsService: StationsService);
    handleConnection(client: Socket): void;
    handleDisconnect(client: Socket): void;
    handleJoinStation(client: Socket, data: {
        stationId: number;
    }): Promise<void>;
    handleLeaveStation(client: Socket, data: {
        stationId: number;
    }): Promise<void>;
    handleChatMessage(client: Socket, data: {
        stationId: number;
        userId: number;
        message: string;
    }): Promise<void>;
    handleGetChatHistory(client: Socket, data: {
        stationId: number;
    }): Promise<void>;
}
