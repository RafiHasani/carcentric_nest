import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { Injectable } from '@nestjs/common';
import { storageBucket } from 'src/core/config/storage_client_configuration';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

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

  async getPresignedUrl(bucket: string, key: string, expiresIn: number = 3600) {
    const command = new GetObjectCommand({
      Bucket: bucket,
      Key: key,
    });
    const url = await getSignedUrl(this.bucket, command, { expiresIn: 900 });
    return {
      uploadUrl: url,
      fileKey: key,
    };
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
