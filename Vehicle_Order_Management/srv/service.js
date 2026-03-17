const cds = require('@sap/cds');
const { SELECT, UPDATE } = require('@sap/cds/lib/ql/cds-ql');

module.exports = cds.service.impl(async function () {
    const { Vehicles, State_tax,Orders,dealers } = this.entities;
    this.before('CREATE', Vehicles, async (req) => {
        const state_name = req.data.state_name;
        const dealer_id=req.data.dealer_id
        const prices = req.data.price
        const modelName=req.data.modelName

        if(prices<30000){
              req.error("Price is Invalid")
        }
       if(!dealer_id || !state_name || !modelName){
        req.error("dealer id, state and modelName should be there")
       }
       
        // Get state config       
        const config = await SELECT.one.from(State_tax).where({ name: state_name });
        console.log(config)
        if (!config) {
            req.error(400, "Invalid state");
        }
        const randomNumber = Math.floor(100 + Math.random() * 999)
        req.data.id = `${config.prefix}-${randomNumber}`;
        // Price calculation
        req.data.price = prices + (prices * config.tax / 100);
    });

    
     this.before('CREATE',dealers,async(req)=>{
       const {name}=req.data
       const {phoneNo}=req.data
       const {locations}=req.data
       const {email}=req.data

       if(!name || !phoneNo || !locations || !email){
        req.error("name, phoneNo, locations and email is required")
       }
      if (email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        req.error('Invalid Email Format');
      }
    }
    if (phoneNo) {
      const phoneRegex =/^[0-9]{10}$/;
      if (!phoneRegex.test(phoneNo)) {
        req.error('Phone number must be 10 digits');
      }
    }
    })

    this.before('CREATE',Orders,async(req)=>{
        const {quantity}=req.data;
        const {status} = req.data;

        if(quantity<1){
            req.error("Invalid quantity")
        }
        if(status==="Placed"){
            req.error("Your order is already placed")
        }
    })
     
    //Action
    this.on('ApproveVehicle', async (req) => {
        const { vehicleId } = req.data;
        const vehicle = await SELECT.one.from(Vehicles).where({ id: vehicleId })
        if (!vehicle) {
            req.error("Vehicle Not Found")
        }
        if (vehicle.status!=='Available') {
            req.error("Vehicle cannot be approved")
        }
        await UPDATE(Vehicles).set({ status: "Approved" }).where({ id: vehicleId })

        return { message: "Vehicle approved Succesfully" }
    })

    //function
    this.on('GetTotalOrderValue',async(req)=>{
        const {vehicleId}=req.data
        const order=await SELECT.one.from(Orders).where({vehicle_id:vehicleId})
        if(!vehicleId){
            req.error("Order not found")
        }
        const vehicle=await SELECT.one.from(Vehicles).where({id:vehicleId})
        const orderValue=order.quantity*vehicle.price;
       return orderValue 
    })

})