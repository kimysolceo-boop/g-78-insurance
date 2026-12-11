import { Module } from '@nestjs/common';
import { IngestionController } from './ingestion.controller.js';
import { IngestionService } from './ingestion.service.js';
import { TxtExtractor } from './extractors/txt.extractor.js';
import { CleanService } from './clean.service.js';
import { ChunkingService } from './chunking.service.js';
import { VectorStorageModule } from '../vector-storage/vector-storage.module.js';
import { PdfExtractor } from './extractors/pdf.extractor.js';
import { DocxExtractor } from './extractors/docx.extractor.js';
import { MultiformatExtractor } from './extractors/multiformat-extractor.js';

@Module({
  controllers: [IngestionController],
  providers: [
    IngestionService,
    TxtExtractor,
    CleanService,
    ChunkingService,
    PdfExtractor,
    DocxExtractor,
    MultiformatExtractor,
  ],
  imports: [VectorStorageModule],
})
export class IngestionModule {}
