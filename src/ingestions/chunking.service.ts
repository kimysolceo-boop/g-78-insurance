import { Injectable } from '@nestjs/common';

@Injectable()
export class ChunkingService {
  // Разбивка на предложения
  chunkBySentences(text: string): string[] {
    return text.split(/(?<=[.!?])(?: |\r?\n)+/);
  }

  // Разбивка по размеру
  chunkBySize(text: string): string[] {
    const chunkSize: number = Number(process.env.CHUNK_SIZE);

    const chunks: string[] = [];
    const allWords: string[] = text.split(/\s/);
    let start: number = 0;

    while (start < allWords.length) {
      // @ts-ignore
      const end: number = start + chunkSize;
      chunks.push(allWords.slice(start, end).join(' ').trim());
      start = end;
    }

    return chunks;
  }

  //   Разбивка по размеру с оверлэпом
  chunkBySizeWithOverlap(text: string): string[] {
    const chunkSize: number = Number(process.env.CHUNK_SIZE);
    const overlap: number = Number(process.env.CHUNK_OVERLAP);

    const chunks: string[] = [];
    const allWords: string[] = text.split(/\s/);
    let start: number = 0;

    while (start < allWords.length) {
      // @ts-ignore
      const end: number = start + chunkSize;
      chunks.push(allWords.slice(start, end).join(' ').trim());
      start = end - overlap;
    }

    return chunks;
  }
}