import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

@Injectable()
export class UsersService {
    async findAll() {
        return prisma.user.findMany({
            include: {
                submissions: true,
                progress: true,
                streak: true,
            },
        });
    }

    async findById(id: number) {
        const user = await prisma.user.findUnique({
            where: { id },
            include: {
                submissions: true,
                progress: true,
                streak: true,
            },
        });

        if (!user) throw new NotFoundException('User not found');
        return user;
    }

    async create(data: { name: string; email?: string }) {
        return prisma.user.create({
            data,
        });
    }
}
