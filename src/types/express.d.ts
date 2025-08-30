import { GoogleUserDto } from '../auth/dto/google.user.dto';

declare module 'express' {
    interface Request {
        user?: GoogleUserDto;
    }
}
