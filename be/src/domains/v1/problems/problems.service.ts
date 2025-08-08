import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

@Injectable()
export class ProblemsService {
    async getProblemsByLessonId(lessonId: number) {
        const problems = await prisma.problem.findMany({
            where: { lessonId: lessonId },
            include: {
                options: {
                    select: {
                        id: true,
                        text: true,
                    },
                },
            },
        });

        // Hapus jawaban benar agar tidak bocor ke frontend
        return problems.map(({ correctValue, ...rest }) => rest);
    }
}
