import { Controller, Get, Param } from '@nestjs/common';
import { StatsService } from './stats.service';

@Controller('api/v1/stats')
export class StatsController {
    constructor(private readonly statsService: StatsService) { }

    @Get(':userId')
    async getStats(@Param('userId') userId: string) {
        return this.statsService.getUserStats(Number(userId));
    }
}
