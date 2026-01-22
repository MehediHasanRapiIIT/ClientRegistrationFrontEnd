// Lookup Models
export interface Country {
  id: number;
  name: string;
}

export interface Division {
  id: number;
  name: string;
}

export interface District {
  id: number;
  name: string;
}

export interface Thana {
  id: number;
  name: string;
}

export interface AddressType {
  id: number;
  name: string;
}

// Client Models
export interface ClientRequest {
  clientName: string;
}

export interface ClientResponse {
  clientId: number;
  message: string;
}

export interface ClientDetails {
  clientId?: number;
  fatherName: string;
  motherName: string;
  dateOfBirth: string;
  gender: string;
  maritalStatus: string;
  spouseName: string;
  nidNumber: string;
}

export interface ClientDetailsResponse {
  clientDetailsId: number;
  message: string;
}

// Address Models
export interface Address {
  clientId?: number;
  address: string;
  countryId: number | null;
  divisionId: number | null;
  districtId: number | null;
  thanaId: number | null;
  city: string;
  zipCode: string;
  mobileNumber: string;
  email: string;
  addressTypeId: number | null;
}

export interface AddressResponse {
  addressId: number;
  message: string;
}

// Account Models
export interface Account {
  officeId: number;
  clientAccountSerialNo: number;
  accountNumber: string;
  clientId?: number;
  accountTitle: string;
  accountOpeningDate: string;
  accountEffectiveDate: string;
  accountExpiryDate: string;
  limitAmount: number;
  entityId: string;
}

export interface AccountResponse {
  accountId: number;
  message: string;
}

// Error Response Model
export interface ErrorResponse {
  status: number;
  message: string;
  errors?: { [key: string]: string };
  timestamp: string;
}