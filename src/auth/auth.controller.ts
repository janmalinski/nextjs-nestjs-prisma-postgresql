import { Controller, Post, Res, UseGuards } from '@nestjs/common';
import type { Response } from "express";

import { CurrentUser } from './current-user.decorator.js';
import type { User } from '../generated/prisma/client.js';
import { AuthService } from './auth.service.js';
import { LocalAuthGuard } from './guards/local-auth.guard.js';


@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService){}

    @UseGuards(LocalAuthGuard)
    @Post('login')
    login(
        @CurrentUser() user: User,
        @Res({ passthrough: true }) response: Response
    ){
       return this.authService.login(user, response)
    }
}
