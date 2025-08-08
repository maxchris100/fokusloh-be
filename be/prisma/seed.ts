import { PrismaClient, ProblemType } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Seed user demo
  await prisma.user.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      name: 'Demo User',
    },
  });

  // 7 Lesson
  const lessonTitles = [
    'Basic Arithmetic',
    'Multiplication Mastery',
    'Division Basics',
    'Fractions Fun',
    'Decimals & Percentages',
    'Algebra Starter',
    'Geometry Basics',
  ];

  // Create lessons
  await prisma.lesson.createMany({
    data: lessonTitles.map((title) => ({ title })),
  });

  const lessons = await prisma.lesson.findMany();

  // Generate problems
  for (const lesson of lessons) {
    const problemsData: any[] = [];

    for (let i = 1; i <= 10; i++) {
      const isMC = Math.random() > 0.5; // 50% multiple choice, 50% input

      if (isMC) {
        problemsData.push({
          lessonId: lesson.id,
          type: 'multiple_choice' as ProblemType,
          question: `${lesson.title}: MC Question ${i} — What is ${i} + ${i}?`,
        });
      } else {
        problemsData.push({
          lessonId: lesson.id,
          type: 'input' as ProblemType,
          question: `${lesson.title}: Input Question ${i} — What is ${i} x 2?`,
          correctValue: String(i * 2),
        });
      }
    }

    await prisma.problem.createMany({
      data: problemsData,
    });

    // Assign multiple choice options & correct answer
    const createdProblems = await prisma.problem.findMany({
      where: { lessonId: lesson.id },
    });

    for (const problem of createdProblems) {
      if (problem.type === 'multiple_choice') {
        const correct = (Number(problem.question.match(/\d+/)?.[0] ?? 0) * 2) || 4;
        const opts = [
          { problemId: problem.id, text: String(correct - 1) },
          { problemId: problem.id, text: String(correct) }, // correct
          { problemId: problem.id, text: String(correct + 2) },
        ];

        await prisma.problemOption.createMany({ data: opts });

        const allOpts = await prisma.problemOption.findMany({
          where: { problemId: problem.id },
        });

        const correctOpt = allOpts.find((o) => o.text === String(correct));
        if (correctOpt) {
          await prisma.problem.update({
            where: { id: problem.id },
            data: { correctOptionId: correctOpt.id },
          });
        }
      }
    }
  }

  console.log('✅ Seeding complete with 7 lessons & 10 problems each.');
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
