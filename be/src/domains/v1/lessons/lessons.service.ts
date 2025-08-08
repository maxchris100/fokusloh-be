import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

@Injectable()
export class LessonsService {
    async getLessonsWithProgress() {
        const userId = 1; // sementara hardcode

        const lessons = await prisma.lesson.findMany({
            include: {
                progress: {
                    where: { userId },
                    select: {
                        progress: true,
                    },
                },
            },
        });

        return lessons.map((lesson) => ({
            id: lesson.id,
            title: lesson.title,
            progress: lesson.progress.length > 0 ? lesson.progress[0].progress : 0,
        }));
    }
}
