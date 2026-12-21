import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { Injectable } from '@nestjs/common';
import { storageBucket } from 'src/core/config/storage_client_configuration';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import UploadFileResponseModel from 'src/domain/models/upload_file_response.model';

@Injectable()
export class StorageBucketService {
  private readonly bucket = storageBucket;

  // Upload a file
  async uploadFile(
    bucket: string,
    key: string,
    body: Buffer | string,
    contentType?: string,
  ) {
    try {
      const command = new PutObjectCommand({
        Bucket: bucket,
        Key: key,
        Body: body,
        ContentType: contentType,
      });

      const output = await this.bucket.send(command);
      return output;
    } catch (error) {
      throw new Error(`Failed to upload file: ${error}`);
    }
  }

  async getPresignedUrlUpload(
    bucket: string,
    files: { fileName: string; contentType: string; fileKey: string }[],
    expiresIn: number = 3600,
  ): Promise<UploadFileResponseModel[]> {
    const urls = await Promise.all(
      files.map(async (file) => {
        try {
          console.log(file.fileKey);

          const getUploadUrlCommand = new PutObjectCommand({
            Bucket: bucket,
            Key: file.fileKey,
          });

          const uploadUrl = await getSignedUrl(
            this.bucket,
            getUploadUrlCommand,
            {
              expiresIn,
            },
          );

          const getDownloadUrlCommand = new GetObjectCommand({
            Bucket: bucket,
            Key: file.fileKey,
          });

          const downloadUrl = await getSignedUrl(
            this.bucket,
            getDownloadUrlCommand,
            {
              expiresIn: expiresIn,
            },
          );

          return new UploadFileResponseModel({
            fileName: file.fileName,
            fileKey: file.fileKey,
            uploadUrl: uploadUrl,
            downloadUrl: downloadUrl,
            status: 'success',
          });
        } catch (error) {
          return new UploadFileResponseModel({
            fileName: file.fileName,
            fileKey: file.fileName,
            status: 'filed',
          });
        }
      }),
    );

    return urls;
  }

  async getPresignedUrlByKey({
    bucket,
    fileKey,
    expiresIn,
  }: {
    bucket: string;
    fileKey: string;
    expiresIn: number;
  }): Promise<string> {
    const command = new GetObjectCommand({
      Bucket: bucket,
      Key: fileKey,
    });

    const url = await getSignedUrl(this.bucket, command, {
      expiresIn: expiresIn,
    });

    return url;
  }

  // Delete a file
  async deleteFile(bucket: string, key: string) {
    const command = new DeleteObjectCommand({
      Bucket: bucket,
      Key: key,
    });
    return this.bucket.send(command);
  }
}
