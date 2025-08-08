import { Module, Global } from '@nestjs/common';
import { PrismaService } from '@/services/prisma.service';
import { JwtModule } from '@nestjs/jwt';

@Global() // Supaya tidak perlu import manual terus
@Module({
    imports: [
        JwtModule.register({
            secret: process.env.JWT_SECRET || 'supersecret',
            signOptions: { expiresIn: '7d' },
        }),],
    providers: [PrismaService,],
    exports: [JwtModule, PrismaService],
})
export class CommonModule { }