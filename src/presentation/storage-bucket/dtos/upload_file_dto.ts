import { Multer } from 'multer';

export class UploadFilesDto {
  files: {
    fileName: string;
    contentType: string;
  }[];
}
