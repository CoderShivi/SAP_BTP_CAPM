namespace vehicle.srv;

using {vehicle.db as db} from '../db/vehicleSchema';

service VehicleServices {
    entity Vehicles            as projection on db.Vehicles;
    entity Dealers             as projection on db.Dealers;
    entity Orders              as projection on db.Orders;
    entity State_taxes         as projection on db.State_taxes;
    entity Payments            as projection on db.Payments;
    entity Deliveries          as projection on db.Deliveries;
    entity VehicleId           as
        projection on Vehicles {
            id
        };

    entity stateName           as
        projection on State_taxes {
            name
        };
    function getFullAddress(dealerId: UUID) returns many String;
}
annotate VehicleServices with @(requires: 'admin');
