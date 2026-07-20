import { double } from '@elastic/elasticsearch/lib/api/types';

type Address = {
  addressLine1: string;
  addressLine2?: string;
  city: string;
  cordinate: Cordinate;
};
type Cordinate = {
  lat: double;
  lng: double;
};

export type { Address, Cordinate };
