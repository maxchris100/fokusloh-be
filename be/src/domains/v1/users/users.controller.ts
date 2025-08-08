import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('api/v1/users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Get()
    async getAllUsers() {
        return this.usersService.findAll();
    }

    @Get(':id')
    async getUserById(@Param('id') id: string) {
        return this.usersService.findById(Number(id));
    }

    @Post()
    async createUser(@Body() body: { name: string; email?: string }) {
        return this.usersService.create(body);
    }
}
