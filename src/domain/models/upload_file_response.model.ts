import { PutObjectCommandOutput } from '@aws-sdk/client-s3';

export default class UploadFileResponseModel {
  fileName: string;
  fileKey?: string;
  uploadUrl?: string;
  data?: PutObjectCommandOutput;
  status: string;
  error?: string;

  constructor(
    private options: {
      fileName: string;
      fileKey?: string;
      uploadUrl?: string;
      data?: PutObjectCommandOutput;
      status: string;
      error?: string;
    },
  ) {}
}
