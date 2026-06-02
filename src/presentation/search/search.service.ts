import {
  QueryDslQueryContainer,
  SortOrder,
} from '@elastic/elasticsearch/lib/api/types';
import { Injectable } from '@nestjs/common';
import { ElasticsearchService } from '@nestjs/elasticsearch';
import { Constants } from 'src/core/common/constants';

@Injectable()
export class SearchService {
  constructor(private readonly elasticsearchService: ElasticsearchService) {}

  async search<T>(
    index: string,
    query: QueryDslQueryContainer,
    page: number = 1,
    limit: number = Constants.PAGE_LIMIT,
    sortType: SortOrder = Constants.ASC_SORT,
  ) {
    const { hits } = await this.elasticsearchService.search<T>({
      index,
      size: limit,
      from: page ? (page - 1) * limit : 0,
      query,
      sort: [{ price: { order: sortType } }],
    });

    const data = hits.hits.map((item) => item._source);
    const totalCount = hits.total ?? 0;
    return [data, totalCount['value']];
  }
}
