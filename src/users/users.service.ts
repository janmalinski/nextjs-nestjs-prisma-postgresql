import { Injectable, UnprocessableEntityException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateUserRequest } from './dto/create-user.request.js';
import { Prisma } from '../generated/prisma/client.js';

@Injectable()
export class UsersService {
    constructor(private readonly prismaService: PrismaService) {}

    async createUser(data: CreateUserRequest) {
        
        try {
            return await this.prismaService.user.create({
                data: {
                    email: data.email,
                    password: await bcrypt.hash(data.password, 10),
                }, 
                select: {
                    email: true,
                    id: true
                }
            });
        } catch (error) {
            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2002'
            ) {
                throw new UnprocessableEntityException('Email already exists');
            }
            throw error;
        }
        
    };

    async getUser(filter: Prisma.UserWhereUniqueInput){
        return this.prismaService.user.findUniqueOrThrow({
            where: filter
        })
    }

}
