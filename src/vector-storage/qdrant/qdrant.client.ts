import { Injectable } from '@nestjs/common';
import { QdrantPoint } from './types/qdrant-point.js';
import axios from 'axios';

@Injectable()
export class QdrantClient {
  private readonly collectionName: string;
  private readonly gdrantUrl: string;

  constructor() {
    this.collectionName = process.env.KNOWLEDGE_DB_COLLECTION_NAME!;
    this.gdrantUrl = process.env.QDRANT_URL!;
  }
  async save(points: QdrantPoint[]): Promise<void> {
    try {
      await axios.put(`${this.gdrantUrl}/collections/${this.collectionName}`, {
        vectors: {
          size: 1536,
          distance: 'Cosine',
        },
      });
    } catch (ignored) {
      // Collection already exists
    }

    await axios.put(
      `${this.gdrantUrl}/collections/${this.collectionName}/points`,
      {
        points: points,
      },
    );
  }
}
