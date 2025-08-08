
export class User {
    id: number;
    name: string;
    totalXp: number;
    currentStreak: number;
    bestStreak: number;
}

// entities/lesson.entity.ts
export class Lesson {
    id: number;
    title: string;
    description?: string;
}

// entities/problem.entity.ts
export enum ProblemType {
    MULTIPLE_CHOICE = 'multiple_choice',
    INPUT = 'input',
}

export class Problem {
    id: number;
    lessonId: number;
    question: string;
    type: ProblemType;
    correctOptionId?: number;
    correctValue?: string;
}

// entities/option.entity.ts
export class ProblemOption {
    id: number;
    problemId: number;
    text: string;
}

// entities/submission.entity.ts
export class Submission {
    id: number;
    userId: number;
    lessonId: number;
    attemptId: string;
    submittedAt: Date;
}

// entities/user_progress.entity.ts
export class UserProgress {
    id: number;
    userId: number;
    lessonId: number;
    progress: number; // from 0 to 1
}

// entities/streak.entity.ts
export class Streak {
    id: number;
    userId: number;
    lastActivityDate: Date;
    currentStreak: number;
    bestStreak: number;
}