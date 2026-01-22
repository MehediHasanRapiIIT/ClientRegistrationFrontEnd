import { Component, OnInit, signal } from '@angular/core';
import type { 
  Country, Division, District, Thana, AddressType,
  ClientDetails, Address, Account
} from '../../models/clientModel';
import { Lookup } from '../../services/lookup';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Client } from '../../services/client';
import { AccountService } from '../../services/account';
import { AddressService } from '../../services/address';

@Component({
  selector: 'app-client-registration',
  imports: [FormsModule, CommonModule],
  templateUrl: './client-registration.html',
  styleUrl: './client-registration.css',
})
export class ClientRegistration implements OnInit {

  clientName = signal<string>('');
  clientId = signal<number | null>(null);
  isSubmitting = signal<boolean>(false);
  successMessage = signal<string>('');
  errorMessage = signal<string>('');

  countries = signal<Country[]>([]);
  divisions = signal<Division[]>([]);
  districts = signal<District[]>([]);
  thanas = signal<Thana[]>([]);
  addressTypes = signal<AddressType[]>([]);


  clientDetails: ClientDetails = {
    fatherName: '',
    motherName: '',
    gender: '',
    dateOfBirth: '',
    maritalStatus: '',
    spouseName: '',
    nidNumber: ''
  };

  address: Address = {
    address: '',
    countryId: null,
    divisionId: null,
    districtId: null,
    thanaId: null,
    city: '',
    zipCode: '',
    mobileNumber: '',
    email: '',
    addressTypeId: null
  };

    account: Account = {
    officeId: 1,
    clientAccountSerialNo: 0,
    accountNumber: '',
    accountTitle: '',
    accountOpeningDate: '',
    accountEffectiveDate: '',
    accountExpiryDate: '',
    limitAmount: 0,
    entityId: ''
  };

  constructor(
    private lookupService: Lookup,
    private clientService: Client,
    private addressService: AddressService,
    private accountService: AccountService) {
  }
 ngOnInit() {
  this.lookupData();
  }
  lookupData(): void {
    this.lookupService.getCountries().subscribe({
      next: (data) => this.countries.set(data),
      error: (err) => this.handleError('Failed to load countries', err)
    });

    this.lookupService.getAddressTypes().subscribe({
      next: (data) => this.addressTypes.set(data),
      error: (err) => this.handleError('Failed to load address types', err)
    });

  }

    onCountryChange(): void {
    this.address.divisionId = null;
    this.address.districtId = null;
    this.address.thanaId = null;
    this.divisions.set([]);
    this.districts.set([]);
    this.thanas.set([]);

    if (this.address.countryId) {
      this.lookupService.getDivisions(this.address.countryId).subscribe({
        next: (data) => this.divisions.set(data),
        error: (err) => this.handleError('Failed to load divisions', err)
      });
    }
  }
  onDivisionChange(): void {
    this.address.districtId = null;
    this.address.thanaId = null;
    this.districts.set([]);
    this.thanas.set([]);

    if (this.address.divisionId) {
      this.lookupService.getDistricts(this.address.divisionId).subscribe({
        next: (data) => this.districts.set(data),
        error: (err) => this.handleError('Failed to load districts', err)
      });
    }
  }
  onDistrictChange(): void {
    this.address.thanaId = null;
    this.thanas.set([]);
    if (this.address.districtId) {
      this.lookupService.getThanas(this.address.districtId).subscribe({
        next: (data) => this.thanas.set(data),
        error: (err) => this.handleError('Failed to load thanas', err)
      });
    }
  }

  isSpouseNameEnabled(): boolean {
    return this.clientDetails.maritalStatus === 'Married';
  }

    submitAll(): void {
    if (!this.validateForm()) {
      return;
    }

    this.isSubmitting.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    console.log('Starting submission process...');

      this.clientService.createClient(this.clientName()).subscribe({
    next: (response) => {
      console.log('Client created successfully:', response);
      this.clientId.set(response.clientId);
      this.saveClientDetailsStep(response.clientId);
    },
    error: (err) => {
      console.error('Client creation error:', err);
      this.handleError('Failed to create client', err);
      this.isSubmitting.set(false);
    }
  });
}
  private saveClientDetailsStep(clientId: number): void {
  const cleanClientDetails: ClientDetails = {
    clientId: clientId,
    fatherName: this.clientDetails.fatherName,
    motherName: this.clientDetails.motherName,
    dateOfBirth: this.clientDetails.dateOfBirth,
    gender: this.clientDetails.gender,
    maritalStatus: this.clientDetails.maritalStatus,
    spouseName: this.clientDetails.spouseName,
    nidNumber: this.clientDetails.nidNumber
  };

  console.log('Saving client details:', cleanClientDetails);

  this.clientService.saveClientDetails(cleanClientDetails).subscribe({
    next: () => {
      console.log('Client details saved successfully');
      this.saveAddressStep(clientId);
    },
    error: (err) => {
      console.error('Client details error:', err);
      this.handleError('Failed to save client details', err);
      this.isSubmitting.set(false);
    }
  });
}

private saveAddressStep(clientId: number): void {
  const cleanAddress: Address = {
    clientId: clientId,
    address: this.address.address,
    countryId: this.address.countryId,
    divisionId: this.address.divisionId,
    districtId: this.address.districtId,
    thanaId: this.address.thanaId,
    city: this.address.city,
    zipCode: this.address.zipCode,
    mobileNumber: this.address.mobileNumber,
    email: this.address.email,
    addressTypeId: this.address.addressTypeId
  };

  console.log('Saving address:', cleanAddress);

  this.addressService.saveAddress(cleanAddress).subscribe({
    next: () => {
      console.log('Address saved successfully');
      this.createAccountStep(clientId);
    },
    error: (err: any) => {
      console.error('Address save error:', err);
      this.handleError('Failed to save address', err);
      this.isSubmitting.set(false);
    }
  });
}


  private createAccountStep(clientId: number): void {
  const cleanAccount: Account = {
    officeId: this.account.officeId,
    clientAccountSerialNo: this.account.clientAccountSerialNo,
    accountNumber: this.account.accountNumber,
    clientId: clientId,
    accountTitle: this.account.accountTitle,
    accountOpeningDate: this.account.accountOpeningDate,
    accountEffectiveDate: this.account.accountEffectiveDate,
    accountExpiryDate: this.account.accountExpiryDate,
    limitAmount: this.account.limitAmount,
    entityId: this.account.entityId
  };

  console.log('Creating account:', cleanAccount);

  this.accountService.createAccount(cleanAccount).subscribe({
    next: (response) => {
      console.log('Account created successfully:', response);
      this.isSubmitting.set(false);
      this.successMessage.set(`Registration successful! Client ID: ${clientId}`);
      this.scrollToTop();
      // Optionally reset form after 10 seconds
      setTimeout(() => this.resetForm(), 10000);
    },
    error: (err) => {
      console.error('Account creation error:', err);
      this.handleError('Failed to create account', err);
      this.isSubmitting.set(false);
    }
  });
}

  validateForm(): boolean {
    if (!this.clientName() || this.clientName().trim() === '') {
      this.errorMessage.set('Client name is required');
      return false;
    }

    if (!this.clientDetails.fatherName || !this.clientDetails.motherName || 
        !this.clientDetails.dateOfBirth || !this.clientDetails.gender || 
        !this.clientDetails.maritalStatus || !this.clientDetails.nidNumber) {
      this.errorMessage.set('Please fill in all required client details');
      return false;
    }

    if (this.isSpouseNameEnabled() && !this.clientDetails.spouseName) {
      this.errorMessage.set('Spouse name is required for married clients');
      return false;
    }

    if (!this.address.address || !this.address.countryId || !this.address.divisionId ||
        !this.address.districtId || !this.address.thanaId || !this.address.city ||
        !this.address.zipCode || !this.address.mobileNumber || !this.address.email ||
        !this.address.addressTypeId) {
      this.errorMessage.set('Please fill in all required address fields');
      return false;
    }

    if (!this.account.accountTitle || !this.account.accountOpeningDate ||
        !this.account.accountEffectiveDate || !this.account.accountExpiryDate ||
        !this.account.limitAmount || this.account.limitAmount <= 0) {
      this.errorMessage.set('Please fill in all required account fields');
      return false;
    }

    return true;
  }

    handleError(message: string, error: any): void {
    console.error(message, error);
    if (error.error && error.error.message) {
      this.errorMessage.set(`${message}: ${error.error.message}`);
    } else {
      this.errorMessage.set(message);
    }
    this.scrollToTop();

  }

  resetForm(): void {
    this.clientName.set('');
    this.clientId.set(null);
    this.successMessage.set('');
    this.errorMessage.set('');

    this.clientDetails = {
      fatherName: '',
      motherName: '',
      dateOfBirth: '',
      gender: '',
      maritalStatus: '',
      spouseName: '',
      nidNumber: ''
    };

    this.address = {
      address: '',
      countryId: null,
      divisionId: null,
      districtId: null,
      thanaId: null,
      city: '',
      zipCode: '',
      mobileNumber: '',
      email: '',
      addressTypeId: null
    };

    this.account = {
      officeId: 1,
      clientAccountSerialNo: 0,
      accountNumber: '',
      accountTitle: '',
      accountOpeningDate: '',
      accountEffectiveDate: '',
      accountExpiryDate: '',
      limitAmount: 0,
      entityId: ''
    };

   
    this.divisions.set([]);
    this.districts.set([]);
    this.thanas.set([]);
  }

  
  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }


}


