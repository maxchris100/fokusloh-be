import { Injectable, BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const XP_PER_CORRECT = 10;

@Injectable()
export class SubmissionsService {
    async handleSubmission(lessonId: number, body: { attempt_id: string; answers: any[] }) {
        const { attempt_id, answers } = body;
        const userId = 1; // Sementara user dummy

        if (!attempt_id || !answers?.length) {
            throw new BadRequestException({
                error: 'Validation',
                message: 'answers must be non-empty',
            });
        }

        // Cek duplikat submission berdasarkan attempt_id jika kamu simpan manual (opsional)
        const existing = await prisma.submission.findUnique({
            where: { id: attempt_id },
        });

        if (existing) {
            throw new ConflictException({
                error: 'DuplicateAttempt',
                message: 'This attempt_id was already processed',
            });
        }

        const problems = await prisma.problem.findMany({
            where: { lessonId: lessonId },
        });

        let correctCount = 0;

        for (const answer of answers) {
            const match = problems.find((p) => p.id === answer.problem_id);
            if (!match) {
                throw new BadRequestException({
                    error: 'InvalidProblem',
                    message: `Problem ${answer.problem_id} not found`,
                });
            }

            if (match.type === 'multiple_choice') {
                if (answer.option_id === match.correctOptionId) correctCount++;
            } else if (match.type === 'input') {
                if (answer.value == match.correctValue) correctCount++;
            }
        }

        const earnedXp = correctCount * XP_PER_CORRECT;

        const result = await prisma.$transaction(async (tx) => {
            const user = await tx.user.findUnique({ where: { id: userId } });

            // Ambil atau buat streak
            let streak = await tx.streak.findUnique({ where: { userId } });

            const now = new Date();
            let isNewDay = true;

            if (streak?.lastActivity) {
                const last = new Date(streak.lastActivity);
                isNewDay = last.toDateString() !== now.toDateString();
            }

            const newCurrent = isNewDay ? (streak?.currentStreak || 0) + 1 : streak?.currentStreak || 0;
            const newBest = Math.max(streak?.bestStreak || 0, newCurrent);

            // Buat submission baru
            await tx.submission.create({
                data: {
                    id: attempt_id,
                    userId,
                    lessonId,
                    answers,
                    correctCount,
                    earnedXp,
                },
            });

            // Update user XP
            await tx.user.update({
                where: { id: userId },
                data: {
                    totalXp: user.totalXp + earnedXp,
                },
            });

            // Update atau buat streak
            await tx.streak.upsert({
                where: { userId },
                create: {
                    userId,
                    currentStreak: newCurrent,
                    bestStreak: newBest,
                    lastActivity: now,
                },
                update: {
                    currentStreak: newCurrent,
                    bestStreak: newBest,
                    lastActivity: now,
                },
            });

            // Update progress
            const total = problems.length;
            const progress = total > 0 ? correctCount / total : 0;

            await tx.userProgress.upsert({
                where: {
                    userId_lessonId: {
                        userId,
                        lessonId,
                    },
                },
                create: {
                    userId,
                    lessonId,
                    progress,
                    completed: progress === 1,
                },
                update: {
                    progress,
                    completed: progress === 1,
                    lastSubmitted: now,
                },
            });

            return {
                attempt_id: attempt_id,
                correctCount,
                earnedXp,
                totalXp: user.totalXp + earnedXp,
                streak: {
                    current: newCurrent,
                    best: newBest,
                },
                lessonProgress: progress,
            };
        });

        return result;
    }

    async getSubmissionResult(submissionId: string) {
        const submission = await prisma.submission.findUnique({
            where: { id: submissionId },
            include: {
                user: {
                    include: {
                        streak: true,
                    },
                },
            },
        });

        if (!submission) {
            throw new NotFoundException('Submission not found');
        }

        const progress = await prisma.userProgress.findUnique({
            where: {
                userId_lessonId: {
                    userId: submission.userId,
                    lessonId: submission.lessonId,
                },
            },
        });

        return {
            correct_count: submission.correctCount,
            earned_xp: submission.earnedXp,
            new_total_xp: submission.user.totalXp,
            streak: {
                current: submission.user.streak?.currentStreak || 0,
                best: submission.user.streak?.bestStreak || 0,
            },
            lesson_progress: progress?.progress ?? 0,
        };
    }

}
