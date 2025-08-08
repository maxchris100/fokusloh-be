import { Logger, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MulterModule } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { HttpModule } from '@nestjs/axios';
import { AppController } from './app.controller';
import { CommonModule } from './services/common.module';
import { LessonsModule } from './domains/v1/lessons/lessons.module';
import { ProblemsModule } from './domains/v1/problems/problems.module';
import { StatsModule } from './domains/v1/stats/stats.module';
import { UsersModule } from './domains/v1/users/users.module';
import { SubmissionsModule } from './domains/v1/submissions/submissions.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    HttpModule,
    CommonModule,
    LessonsModule,
    ProblemsModule,
    StatsModule,
    UsersModule,
    SubmissionsModule,
    MulterModule.register({
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
          const ext = extname(file.originalname);
          cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
        },
      }),
    }),
  ],
  controllers: [
    AppController,
  ],
  providers: [
    Logger,
  ],
})
export class AppModule { }
