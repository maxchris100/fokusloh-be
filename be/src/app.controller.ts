import { Controller, Get } from "@nestjs/common";
import * as fs from 'fs';
import * as path from 'path';
import { ApiExcludeEndpoint } from '@nestjs/swagger';

@Controller()
export class AppController {
  constructor() { }

  @ApiExcludeEndpoint()
  @Get()
  getHello(): string {
    const filePath = path.join(__dirname, '..', 'version.json');
    const fileContent = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(fileContent);
  }
}