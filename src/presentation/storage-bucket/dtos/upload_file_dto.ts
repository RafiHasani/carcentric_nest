import { Multer } from 'multer';

export class UploadFilesDto {
  files: {
    fileName: string;
    file: Express.Multer.File;
    contentType: string;
  }[];
}
