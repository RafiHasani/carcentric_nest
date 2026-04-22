import { QueryDslQueryContainer } from '@elastic/elasticsearch/lib/api/types';
import { Injectable } from '@nestjs/common';
import { ElasticsearchService } from '@nestjs/elasticsearch';

@Injectable()
export class SearchService {
  constructor(private readonly elasticsearchService: ElasticsearchService) {}

  async search<T>(index: string, query: QueryDslQueryContainer) {
    const { hits } = await this.elasticsearchService.search<T>({
      index,
      query,
    });

    return hits.hits.map((item) => item._source);
  }
}
