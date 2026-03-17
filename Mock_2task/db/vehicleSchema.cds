namespace vehicle.db;
entity Vehicles {
    key id:String;
    modelName:String;
    oldPrice:Decimal(10,2);
    newPrice:Decimal(10,2);
    status:String enum{
    Available;
    Reserved;
    Sold;
    Delivered
    };
    dealer:Association to Dealers;
    state:Association to State_taxes;
    createdAt:Timestamp;
    createdBy:String;
    modifiedAt:Timestamp;
    modifiedBy:String;
};  
entity Dealers {
    key id:UUID;
    name:String;
    locations:String;
    phoneNo:String;
    email:String;
    vehicle:Association to many Vehicles on vehicle.dealer=$self;
    createdAt:Timestamp;
    createdBy:String;
    modifiedAt:Timestamp;
    modifiedBy:String;
};
entity Orders {
    key id:UUID;
    quantity:Integer;
    status:String enum{
        Placed;
        Pending;
        Cancelled
    }
    vehicle:Association to Vehicles;
    payment:Composition of many Payments on payment.order=$self; 
    delivery:Composition of many Deliveries on delivery.order=$self;
    createdAt:Timestamp;
    createdBy:String;
    modifiedAt:Timestamp;
    modifiedBy:String;
}
entity State_taxes {
    key name:String;
    tax:Decimal(10,2);
    prefix:String(2);
    createdAt:Timestamp;
    createdBy:String;
}
entity Payments {
    key id:UUID;
    Amount:Decimal(10,2);
    paymentMethod:String enum{
        Cash;
        UPI;
        Credit_Card;
        Debit_card;
        NetBanking;         
    }
    paymentStatus:String enum{
       Pending;
       Completed;
       Cancelled;
    };
    paymentDate:Date;
    order:Association to Orders;
    createdAt:Timestamp;
    createdBy:String;
    modifiedAt:Timestamp;
    modifiedBy:String;
}
entity Deliveries {
    key id:UUID;
    deliveryDate:Date;
    deliveryStatus:String enum{
        Pending;
        Shipped; 
        Cancelled
    }
    order : Association to Orders;  
    createdAt:Timestamp;
    createdBy:String; 
    modifiedAt:Timestamp;
    modifiedBy:String 
}