import { Injectable } from '@nestjs/common';
import { TxtExtractor } from './txt.extractor.js';
import { PdfExtractor } from './pdf.extractor.js';
import { DocxExtractor } from './docx.extractor.js';
import { UnsupportedFileFormatException } from '../../exceptions/unsupported-file-format.exception.js';

@Injectable()
export class MultiformatExtractor {
  constructor(
    private readonly txtExtractor: TxtExtractor,
    private readonly pdfExtractor: PdfExtractor,
    private readonly docxExtractor: DocxExtractor,
  ) {}

  async extract(file: Express.Multer.File): Promise<string>{
    switch (file.mimetype) {
      case 'text/plain':
        return this.txtExtractor.extract(file.buffer);
      case 'application/pdf':
        return this.pdfExtractor.extract(file.buffer);
      case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
        return this.docxExtractor.extract(file.buffer);
      default:
        throw new UnsupportedFileFormatException(`${file.mimetype} format is not supported`
        );
    }
  }
}