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
      return this.bucket.send(command);
    } catch (error) {
      throw new Error(`Failed to upload file: ${error}`);
    }
  }

  async getPresignedUrl(
    bucket: string,
    files: { fileName: string; contentType: string }[],
    expiresIn: number = 3600,
  ) {
    const urls = await Promise.all(
      files.map(async (file) => {
        const key = `${Date.now()}-${file.fileName}`;

        const command = new PutObjectCommand({
          Bucket: bucket,
          Key: key,
          ContentType: file.contentType,
        });

        const uploadUrl = await getSignedUrl(this.bucket, command, {
          expiresIn,
        });

        return new UploadFileResponseModel(file.fileName, key, uploadUrl);
      }),
    );

    return urls;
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
