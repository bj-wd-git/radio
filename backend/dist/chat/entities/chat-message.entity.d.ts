import { User } from '../../auth/entities/user.entity';
import { Station } from '../../stations/entities/station.entity';
export declare class ChatMessage {
    id: number;
    message: string;
    user: User;
    userId: number;
    station: Station;
    stationId: number;
    createdAt: Date;
}
