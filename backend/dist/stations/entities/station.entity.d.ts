import { User } from '../../auth/entities/user.entity';
export declare enum StationStatus {
    PENDING = "pending",
    APPROVED = "approved",
    REJECTED = "rejected",
    LIVE = "live",
    OFFLINE = "offline"
}
export declare class Station {
    id: number;
    name: string;
    description: string;
    genre: string;
    status: StationStatus;
    isLive: boolean;
    streamKey: string;
    listenerCount: number;
    owner: User;
    ownerId: number;
    createdAt: Date;
    updatedAt: Date;
}
