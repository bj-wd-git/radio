import { Station } from '../../stations/entities/station.entity';
import { ChatMessage } from '../../chat/entities/chat-message.entity';
export declare enum UserRole {
    USER = "user",
    ADMIN = "admin"
}
export declare class User {
    id: number;
    username: string;
    email: string;
    password: string;
    displayName: string;
    role: UserRole;
    isActive: boolean;
    stations: Station[];
    messages: ChatMessage[];
    createdAt: Date;
    updatedAt: Date;
}
