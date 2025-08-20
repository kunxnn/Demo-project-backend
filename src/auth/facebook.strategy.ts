// facebook.strategy.ts
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-facebook';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class FacebookStrategy extends PassportStrategy(Strategy, 'facebook') {


    constructor(private configService: ConfigService) {
        const clientID = configService.get('FB_APP_ID');
        const clientSecret = configService.get('FB_APP_SECRET');

        // console.log('FB_APP_ID:', clientID);
        // console.log('FB_APP_SECRET:', clientSecret);

        super({
            clientID,
            clientSecret,
            callbackURL: 'http://localhost:3333/auth/facebook/callback',
            profileFields: ['id', 'emails', 'name', 'picture.type(large)'],
        });
    }

    async validate(accessToken: string, refreshToken: string, profile: any) {
        const { name, emails, id, photos } = profile;
        const user = {
            facebookId: id,
            email: emails[0].value,
            name: `${name.givenName} ${name.familyName}`,
            picture: photos[0].value,
        };

        return user;
    }
}
