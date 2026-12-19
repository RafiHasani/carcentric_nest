import { IsArray } from 'class-validator';

export class UploadFilesDto {
  @IsArray()
  files: {
    fileName: string;
    contentType: string;
    fileKey: string;
  }[];
}
