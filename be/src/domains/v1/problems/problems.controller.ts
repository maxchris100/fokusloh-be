import { Controller, Get, Param } from '@nestjs/common';
import { ProblemsService } from './problems.service';

@Controller('api/v1/problems')
export class ProblemsController {
    constructor(private readonly problemsService: ProblemsService) { }

    @Get(':lessonId')
    getProblemsByLesson(@Param('lessonId') lessonId: string) {
        return this.problemsService.getProblemsByLessonId(+lessonId);
    }
}
