import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthService {
    private userRepository;
    private jwtService;
    constructor(userRepository: Repository<User>, jwtService: JwtService);
    register(createUserDto: CreateUserDto): Promise<{
        id: number;
        username: string;
        email: string;
        displayName: string;
        role: import("./entities/user.entity").UserRole;
        isActive: boolean;
        stations: import("../stations/entities/station.entity").Station[];
        messages: import("../chat/entities/chat-message.entity").ChatMessage[];
        createdAt: Date;
        updatedAt: Date;
    }>;
    validateUser(username: string, password: string): Promise<any>;
    login(loginDto: LoginDto): Promise<{
        access_token: string;
        user: {
            id: any;
            username: any;
            email: any;
            displayName: any;
            role: any;
        };
    }>;
    findById(id: number): Promise<User>;
}
