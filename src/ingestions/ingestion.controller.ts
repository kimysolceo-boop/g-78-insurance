import { Controller, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { IngestionService } from './ingestion.service.js';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller("ingestion")
export class IngestionController {
  constructor(private readonly ingestionService: IngestionService) {}

  @Post("upload")
  @UseInterceptors(FileInterceptor("file"))
  async upload(@UploadedFile() file: Express.Multer.File): Promise<void>{
    await this.ingestionService.ingest(file);
  }
}