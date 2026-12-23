export interface DistributorAddress {
  street: string;
  neighborhood: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface DistributorPhone {
  label: string;
  number: string;
}

export interface DistributorSchedule {
  days: string;
  opensAt: string;
  closesAt: string;
}

export interface Distributor {
  id: string;
  name: string;
  contactName: string | null;
  address: DistributorAddress;
  phones: DistributorPhone[];
  whatsapp: string | null;
  email: string | null;
  website: string | null;
  schedules: DistributorSchedule[];
  googleMapsUrl: string | null;
  order: number;
  active: boolean;
}