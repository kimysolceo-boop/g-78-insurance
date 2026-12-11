import { Injectable } from '@nestjs/common';

@Injectable()
export class CleanService {
  cleanText(text: string): string {
    text = this.normalizeLineEndings(text);
    text = this.collapseSpaces(text);
    text = this.removeCompanyName(text);
    text = this.removeCopyright(text);
    text = this.removePdfPageMarkers(text);
    text = this.removePageNumbers(text);
    text = this.removeHorizontalLines(text);
    text = this.collapseEmptyLines(text);

    return text.trim();
  }

  private normalizeLineEndings(text: string): string {
    return text.replace(/\r\n?/g, '\n');
  }

  private collapseSpaces(text: string): string {
    return text.replace(/ +/g, ' ');
  }

  private removeCompanyName(text: string): string {
    return text.replace(/^\s*EuroProtect Insurance\s*$/gim, '');
  }

  private removeCopyright(text: string): string {
    return text.replace(/^©\s*EuroProtect Insurance\s*$/gim, '');
  }

  // -- 1 of 3 --
  private removePdfPageMarkers(text: string): string {
    return text.replace(/^--\s*\d+\s+of\s+\d+\s*--$/gm, '');
  }

  private removePageNumbers(text: string): string {
    return text.replace(/^Page \d+\s*$/gm, '');
  }

  private removeHorizontalLines(text: string): string {
    return text.replace(/^—+\s*$/gm, '');
  }

  private collapseEmptyLines(text: string): string {
    return text.replace(/\n{3,}/g, '\n\n');
  }
}
