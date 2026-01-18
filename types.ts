export enum ConversionFormat {
  DOCX = 'docx',
  DOC = 'doc',
  TXT = 'txt',
}

export enum ProcessStatus {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  ANALYZING = 'ANALYZING',
  CONVERTING = 'CONVERTING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR',
}

export interface FileData {
  file: File;
  previewUrl?: string;
  base64?: string;
}

export interface ConversionResult {
  text: string;
  format: ConversionFormat;
  fileName: string;
}
