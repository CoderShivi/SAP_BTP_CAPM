namespace external.srv;
using {API_BUSINESS_PARTNER as s4} from './external/API_BUSINESS_PARTNER';
using {externalApi.db as db} from '../db/external';

service externalAPI{
    entity Emails as projection on s4.A_AddressEmailAddress{
        AddressID,
        EmailAddress,
        OrdinalNumber,
        SearchEmailAddress
    };   
    entity faxNumber as projection on db.faxNumber;
    entity Customer as projection on db.Customer;
    action syncFaxData() returns String;
}