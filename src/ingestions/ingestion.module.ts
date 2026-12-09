import { Module } from '@nestjs/common';
import { IngestionController } from './ingestion.controller.js';
import { IngestionService } from './ingestion.service.js';
import { TxtExtractor } from './extractors/txt.extractor.js';
import { CleanService } from './clean.service.js';
import { ChunkingService } from './chunking.service.js';
import { VectorStorageModule } from '../vector-storage/vector-storage.module.js';

@Module({
  controllers: [IngestionController],
  providers: [IngestionService, TxtExtractor, CleanService, ChunkingService],
  imports: [VectorStorageModule],
})
export class IngestionModule {}
