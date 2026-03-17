namespace service.srv;
using {vehicle.db as db} from '../db/schema';

service  vehicleServices {
entity Vehicles as projection on db.Vehicles;
entity dealers as projection on db.Dealers;
entity Orders as projection on db.Orders;
entity State_tax as projection on db.State_tax;
action ApproveVehicle(vehicleId:String) returns String;
function GetTotalOrderValue(vehicleId:String) returns Decimal(10,2);
}
