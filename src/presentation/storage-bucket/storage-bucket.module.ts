import { Module } from '@nestjs/common';
import { StorageBucketService } from './storage-bucket.service';

@Module({ imports: [StorageBucketService], exports: [StorageBucketService] })
export class StorageBucketModule {}
