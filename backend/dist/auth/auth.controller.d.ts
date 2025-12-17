import { AuthService } from './auth.service';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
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
    getProfile(req: any): Promise<import("./entities/user.entity").User>;
}
