const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {
  const maps = await cds.connect.to('MAP_API');
  const geo = await cds.connect.to('geo-api');

  console.log("DESTINATION CONNECTED");
  this.on('getLocationDetails', async (req) => {
    try {
      const address = req.data.address;

      if (!address) req.error(400, 'Address is required');

      const path = `/search?q=${encodeURIComponent(address)}&format=jsonv2&limit=1`;
      const data = await maps.send('GET', path, null,{
        'User-Agent' : 'Task6-Shivani@ladera',
        'Accept'     : 'application/json'
      });

      if (!data || data.length === 0) return `${address} not found`;

      return {
        latitude: data[0].lat,
        longitude: data[0].lon,
        location: data[0].display_name.split(',').slice(-3).join(','),
        addresstype: data[0].addresstype
      };

    } catch (err) {
      console.error("ERROR in getCoordinates:", err);
      req.error(500, err.message);
    }
  });

  this.on('getDistricts', async (req) => {
  const { country, state } = req.data;
 
  try {
    const response = await geo.send({
      method: 'GET',
      path:`/searchJSON?q=${encodeURIComponent(state)}&country=${country}&featureCode=ADM2&maxRows=1000&username=Abhigna_1801`
  });
 
    if (!response.geonames || response.geonames.length === 0) {
      return req.error(400, "No districts found");
    }
 
    const districtSet = new Set();
    response.geonames.forEach(loc => {
      if (loc.name) {
        districtSet.add(loc.name);
      }
    });
 
    return Array.from(districtSet);
 
  } catch (err) {
    console.error(err.message);
    return req.error(500, "API failed");
  }
});
  this.on('getPlaces', async (req) => {
  const { district } = req.data;
 
  try {
    //  Get coordinates of district
    const geoRes = await geo.send({
      method:'GET',
     path: `/searchJSON?q=${encodeURIComponent(district)}&maxRows=1&username=Abhigna_1801`
  });
 
    if (!geoRes.geonames.length) {
      return req.error(400, "District not found");
    }
 
    const { lat, lng } = geoRes.geonames[0];
 
    // Step 2: Get nearby places (areas)
    const nearbyRes = await geo.send({
      method:'GET',
      path:`/findNearbyPlaceNameJSON?lat=${lat}&lng=${lng}&radius=10&maxRows=50&username=Abhigna_1801`
  });
 
    const placeSet = new Set();
 
    nearbyRes.geonames.forEach(loc => {
      if (loc.name) {
        placeSet.add(loc.name);
      }
    });
 
    return Array.from(placeSet);
 
  } catch (err) {
    console.error(err.message);
    return req.error(500, "API failed");
  }
});
});