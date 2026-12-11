import { InternalServerErrorException } from '@nestjs/common';

export class UnsupportedFileFormatException extends InternalServerErrorException {
  constructor(message: string) {
    super(message);
  }
}
