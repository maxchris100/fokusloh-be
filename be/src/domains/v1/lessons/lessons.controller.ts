import { Controller, Get } from '@nestjs/common';
import { LessonsService } from './lessons.service';

@Controller('api/v1/lessons')
export class LessonsController {
    constructor(private readonly lessonsService: LessonsService) { }

    @Get()
    findAll() {
        return this.lessonsService.getLessonsWithProgress();
    }
}
