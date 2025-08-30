import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, VerifyCallback } from 'passport-google-oauth20';
import { ref } from 'process';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {


    constructor() {
        super({
            clientID: process.env.GOOGLE_CLIENT_ID!,       // from Google Cloud Console
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!, // from Google Cloud Console
            callbackURL: process.env.APP_HOST! + '/auth/google/callback',
            scope: ['email', 'profile'],
            passReqToCallback: false
        });
    }

    authorizationParams(options: any): any {
        return {
            access_type: 'offline',
            prompt: 'consent',
        };
    }

    async validate(accessToken: string, refreshToken: string, profile: any, done: VerifyCallback): Promise<any> {
        const { name, emails, photos } = profile;
        const user = {
            email: emails[0].value,
            firstName: name.givenName,
            lastName: name.familyName,
            picture: photos[0].value,
            accessToken,
            refreshToken
        };
        done(null, user); // attaches to req.user
    }
}
