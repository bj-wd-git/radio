import { Repository } from 'typeorm';
import { ChatMessage } from './entities/chat-message.entity';
import { CreateChatMessageDto } from './dto/create-chat-message.dto';
export declare class ChatService {
    private chatMessageRepository;
    constructor(chatMessageRepository: Repository<ChatMessage>);
    create(createChatMessageDto: CreateChatMessageDto): Promise<ChatMessage>;
    findByStation(stationId: number, limit?: number): Promise<ChatMessage[]>;
    remove(id: number): Promise<void>;
}
