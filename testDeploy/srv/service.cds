namespace address.srv;

service MapService { 
function getLocationDetails(address: String) returns {
    latitude  : Decimal(9,6);
    longitude : Decimal(9,6);
    formatted : String;
  };

  function getDistricts(country:String, state:String) returns many String;
  function getPlaces(district:String) returns many String;

}