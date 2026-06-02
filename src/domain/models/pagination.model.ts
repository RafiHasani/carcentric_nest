export class PaginatedResponseModel<T> {
  data?: T[];

  meta: {
    totalItems: number;
    itemCount: number;
    itemsPerPage: number;
    totalPages: number;
    currentPage: number;
  };

  constructor(data: T[] = [], totalItems: number, page: number, limit: number) {
    this.data = data;
    this.meta = {
      totalItems,
      itemCount: data.length,
      itemsPerPage: limit,
      totalPages: Math.ceil(totalItems / limit) || 1,
      currentPage: page,
    };
  }
}
