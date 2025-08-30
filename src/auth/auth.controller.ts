import { Controller, Get, Redirect, Req, Res, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import type { Request, Response } from 'express';
import { GoogleUserDto } from './dto/google.user.dto';

@Controller('auth')
export class AuthController {
    // Step 1: redirect user to Google login
    @Get('google')
    @UseGuards(AuthGuard('google'))
    async googleAuth(@Req() req) { }

    // Step 2: Google redirects back here after login
    @Get('google/callback')
    @UseGuards(AuthGuard('google'))
    async googleAuthRedirect(@Req() req: Request, @Res() res: Response) {
        const user = req.user as GoogleUserDto;

        // Build redirect URL with params
        const redirectUrl = `http://localhost:5173/auth/success?token=${user.accessToken}&email=${encodeURIComponent(
            user.email,
        )}&firstName=${encodeURIComponent(user.firstName)}&lastName=${encodeURIComponent(
            user.lastName,
        )}&picture=${encodeURIComponent(user.picture)}`;

        return res.redirect(redirectUrl);
    }
}
