export interface BankLocation {
  code: string;
  name: string;
}

export interface BankLocationDetails extends BankLocation {
  details: BankDetail[];
}

interface BankDetail {
  label: string;
  value: string;
}
