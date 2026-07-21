import { S3Client } from '@aws-sdk/client-s3';
import { config } from 'dotenv';
config();

export const storageBucket = new S3Client({
  region: process.env.AWS_REGION,
  forcePathStyle: true,
  endpoint: `http://${process.env.MINIO_ENDPOINT}:${process.env.MINIO_PORT}`,
  credentials: {
    secretAccessKey: `${process.env.MINIO_SECRET_KEY}`,
    accessKeyId: `${process.env.MINIO_ACCESS_KEY}`,
  },
});
