import { Injectable } from '@nestjs/common';
import { QdrantClient } from './qdrant/qdrant.client.js';
import { EmbeddingsService } from '../embeddings/embeddings.service.js';
import { QdrantPoint } from './qdrant/types/qdrant-point.js';
import { randomUUID } from 'node:crypto';

@Injectable()
export class VectorStorageService {
  constructor(
    private readonly client: QdrantClient,
    private readonly embeddingService: EmbeddingsService,
  ) {}

  async saveToDb(payloads: object[]): Promise<void> {
    // "{"text": "rules", author: "", "doc": "test.txt"}"
    const texts: string[] = payloads.map((p: object): string =>
      JSON.stringify(p),
    );

    const embeddings: number[][] =
      await this.embeddingService.createEmbeddings(texts);

    const points: QdrantPoint[] = this.generatePoints(
      embeddings,
      payloads,
    );

    await this.client.save(points);
  }
// вспомогательный метод для формирования структуры points
  private generatePoints(
    vectors: number[][],
    payloads: object[],
  ): QdrantPoint[] {
    const points: QdrantPoint[] = [];

    for (let i: number = 0; i < vectors.length; i++) {
      const point: QdrantPoint = new QdrantPoint();
      point.id = randomUUID();
      point.vector = vectors[i];
      point.payload = payloads[i];
      points.push(point);
    }

    return points;
  }
}