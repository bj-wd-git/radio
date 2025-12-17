import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { StationsService } from '../stations/stations.service';
export declare class StreamingGateway implements OnGatewayConnection, OnGatewayDisconnect {
    private stationsService;
    server: Server;
    private publishers;
    private listeners;
    constructor(stationsService: StationsService);
    handleConnection(client: Socket): void;
    handleDisconnect(client: Socket): void;
    handlePublish(client: Socket, data: {
        stationId: number;
        streamKey: string;
    }): Promise<void>;
    handleSubscribe(client: Socket, data: {
        stationId: number;
    }): Promise<void>;
    handleOffer(client: Socket, data: {
        stationId: number;
        offer: any;
    }): void;
    handleAnswer(client: Socket, data: {
        stationId: number;
        answer: any;
        socketId: string;
    }): void;
    handleIceCandidate(client: Socket, data: {
        stationId: number;
        candidate: any;
        targetSocketId?: string;
    }): void;
}
