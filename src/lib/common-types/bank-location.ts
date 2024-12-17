import { BankDetail } from '@/lib/common-types/bank-detail';

export interface BankLocation {
  code: string;
  name: string;
  details: BankDetail[];
}
