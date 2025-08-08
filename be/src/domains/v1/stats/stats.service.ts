import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

@Injectable()
export class StatsService {
    async getUserStats(userId: number) {
        const user = await prisma.user.findUnique({
            where: { id: userId },
            include: {
                progress: true,
                submissions: true,
                streak: true,
            },
        });

        if (!user) throw new NotFoundException('User not found');

        const totalLessons = await prisma.lesson.count();
        const completedLessons = user.progress.filter((p) => p.completed).length;

        return {
            userId: user.id,
            name: user.name,
            totalXp: user.totalXp,
            totalSubmissions: user.submissions.length,
            completedLessons,
            totalLessons,
            streak: {
                current: user.streak?.currentStreak ?? 0,
                best: user.streak?.bestStreak ?? 0,
                lastActivity: user.streak?.lastActivity ?? null,
            },
        };
    }
}
