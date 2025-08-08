import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { SubmissionsService } from './submissions.service';

@Controller('api/v1/submissions')
export class SubmissionsController {
    constructor(private readonly submissionsService: SubmissionsService) { }

    @Post(':id/submit')
    submitLesson(
        @Param('id') lessonId: string,
        @Body() body: { attempt_id: string; answers: any[] },
    ) {
        return this.submissionsService.handleSubmission(+lessonId, body);
    }


    @Get(':id/result')
    getResult(@Param('id') submissionId: string) {
        return this.submissionsService.getSubmissionResult(submissionId);
    }
}
