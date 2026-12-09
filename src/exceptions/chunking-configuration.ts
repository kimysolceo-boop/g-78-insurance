import { InternalServerErrorException } from '@nestjs/common';

export class ChunkingConfigurationException extends InternalServerErrorException {
  constructor(message: string) {
    super(message);
  }
}
