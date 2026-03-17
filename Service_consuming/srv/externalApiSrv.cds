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
    entity FaxNumber as projection on s4.A_AddressFaxNumber{
        AddressID,
        FaxCountry,
        FaxNumber,
        InternationalFaxNumber
    };

    entity Employee as projection on s4.A_BPEmployment;
    entity Customer as projection on db.Customer;
}
