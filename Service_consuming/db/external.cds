namespace externalApi.db;
using { API_BUSINESS_PARTNER as s4 } from '../srv/external/API_BUSINESS_PARTNER';

entity PersistFax{
    key ID:UUID;
      AddressID:String;
      FaxCountry:String;
      FaxNumber:String;
      InternationalFaxNumber:String;
}

entity Customer {
    key ID:UUID;
    name:String;
    phone:String; 
    address:String;
    AddressID:String;
    partner:Association to many s4.A_AddressFaxNumber on partner.AddressID=AddressID;
}