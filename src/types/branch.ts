
export interface BranchAddress {
  street: string;
  neighborhood: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface BranchPhone {
  label: string;
  number: string;
}

export interface BranchSchedule {
  days: string;
  opensAt: string;
  closesAt: string;
}

export interface Branch {
  id: string;
  name: string;
  description: string;
  address: BranchAddress;
  phones: BranchPhone[];
  whatsapp: string | null;
  email: string | null;
  schedules: BranchSchedule[];
  googleMapsUrl: string;
  order: number;
  active: boolean;
}
