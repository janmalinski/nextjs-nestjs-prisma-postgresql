import { Injectable, UnauthorizedException } from '@nestjs/common';
import ms from "ms";
import * as bcrypt from "bcrypt";
import { Response } from "express";

import { UsersService } from '../users/users.service.js';
import { User } from '../generated/prisma/client.js';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {
    constructor(private readonly usersService: UsersService, private readonly configService: ConfigService){}

    async login(user: User, response: Response) {
        const expires = new Date();
        expires.setMilliseconds(
            expires.getMilliseconds() + ms(this.configService.getOrThrow<ms.StringValue>('JWT_EXPIRATION')),
        )
    }

    async verifyUser(email: string, password: string) {
        try {
            const user = await this.usersService.getUser({ email });
            const authenticated = await bcrypt.compare(password, user.password);
            if(!authenticated){
                throw new UnauthorizedException();
            }
            return user;
        } catch (error) {
            throw new UnauthorizedException('Credentials are not valid.')
        }
    }
}
