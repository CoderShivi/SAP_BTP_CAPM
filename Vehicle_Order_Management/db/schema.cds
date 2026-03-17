namespace vehicle.db;
using { managed } from '@sap/cds/common';

entity Vehicles :  managed {
    key id:String;
    modelName:String;
    price:Decimal(10,2);
    status:String enum{
    Available;
    Reserved;
    Approved;
    Delivered
    };
    dealer:Association to Dealers;
    Order:Composition of many Orders on Order.vehicle=$self;
    state:Association to State_tax;
};

entity Dealers :managed{
    key id:UUID;
    name:String;
    locations:String;
    phoneNo:String;
    email:String;
    vehicle:Association to many Vehicles on vehicle.dealer=$self;

};

entity Orders: managed{
    key id:UUID;
    quantity:Integer;
    status:String enum{
        Placed;
        Pending;
        Cancelled
    }
    vehicle:Association to Vehicles;
}

entity State_tax:managed{
    key name:String;
    tax:Decimal(10,2);
    prefix:String(2);
}