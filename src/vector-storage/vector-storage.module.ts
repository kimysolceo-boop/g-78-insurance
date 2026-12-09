import { Module } from '@nestjs/common';
import { VectorStorageController } from './vector-storage.controller.js';
import { VectorStorageService } from './vector-storage.service.js';
import { QdrantClient } from './qdrant/qdrant.client.js';
import { EmbeddingsModule } from '../embeddings/embeddings.module.js';

@Module({
  controllers: [VectorStorageController],
  providers: [VectorStorageService, QdrantClient],
  imports: [EmbeddingsModule],
  exports: [VectorStorageService],
})
export class VectorStorageModule {}
