const cds = require('@sap/cds');
const { INSERT, SELECT, UPDATE, DELETE } = require('@sap/cds/lib/ql/cds-ql');
module.exports = cds.service.impl(async function () {
    const { Vehicles, Dealers, Orders, State_taxes, Payments, Deliveries} = this.entities
    const addressSrv = await cds.connect.to('ADDRESS_API_Local');

    this.before('CREATE', Vehicles, async (req) => {
        const { state_name, dealer_id, oldPrice, newPrice, modelName } = req.data;    
        const createdAt=new Date();
        const createdBy=req.user.id;
        const modifiedAt=new Date();
        const modifiedBy=req.user.id;

        if (newPrice < 1 || oldPrice < 1) {
            req.error("Price is Invalid")
        }
        if (!dealer_id || !state_name || !modelName) {
            req.error("dealer id, state and modelName should be there")
        }
        const config = await SELECT.one.from(State_taxes).where({ name: state_name });
        console.log(config)
        if (!config) {
            req.error(400, "Invalid state");
        }
        const randomNumber = Math.floor(100 + Math.random() * 999)
        req.data.id = `${config.prefix}-${randomNumber}`;
        req.data.newPrice = newPrice + (newPrice * config.tax / 100);
        req.data.createdAt=createdAt;
        req.data.createdBy=createdBy;
        req.data.modifiedAt=modifiedAt;
        req.data.modifiedBy=modifiedBy;
    });

    this.on("CREATE", Vehicles, async (req) => {
        try {
             const data = req.data
            const vehicle = await INSERT.into(Vehicles).entries(data)
            return {
                data: vehicle,
                message: "vehicle created"
            }
        } catch (error) {
            req.error(500, "Server Error")
        }

    })

    this.on("READ", Vehicles, async (req) => {
        try {
            const vehicle = await SELECT.from(Vehicles)
            return {
                data: vehicle,
                message: "You can see vehicle"
            }
        } catch (error) {
            req.error(500, "Server Error")
        }
    })

    this.before('UPDATE', Vehicles, async (req) => {
        const { id, newPrice } = req.data
        const modifiedAt=new Date()
        const modifiedBy=req.user.id;
        if (!newPrice) return
        const vehicle = await SELECT.one.from(Vehicles).where({ id })

        if (!vehicle) {
            req.error("Vehicle not found")
        }
        req.data.oldPrice = vehicle.newPrice
        req.data.modifiedAt=modifiedAt;
        req.data.modifiedBy=modifiedBy;

    })

    this.on("UPDATE", Vehicles, async (req) => {
        try {
            const Vehicle = await UPDATE(Vehicles).set(req.data).where({ id: req.data.id })
            return {
                data: Vehicle,
                message: "Vehicle is updated succesfully"
            }
        }
        catch (error) {
            req.error(500, "Server Error")
        }
    })

    this.on("DELETE", Vehicles, async (req) => {
        try {
            const id = req.data.id
            await DELETE.from(Vehicles).where({ id })
            return {
                message: "vehicle is deleted Succesfully"
            }
        }
        catch (error) {
            req.error(500, "Server Error")
        }
    })

    // Validation for dealer
   this.before('CREATE', 'Dealers', async (req) => {
 
    const { name, phoneNo, locations, email } = req.data;
 
    const createdAt = new Date();
    const createdBy = req.user.id;
    const modifiedAt = new Date();
    const modifiedBy = req.user.id;
 
    if (!name || !phoneNo || !locations || !email) {
      req.error("name, phoneNo, locations and email are required");
    }
 
    if (email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        req.error('Invalid Email Format');
      }
    }
 
    if (phoneNo) {
      const phoneRegex = /^[0-9]{10}$/;
      if (!phoneRegex.test(phoneNo)) {
        req.error('Phone number must be 10 digits');
      }
    }    
    req.data.createdAt = createdAt;
    req.data.createdBy = createdBy;
    req.data.modifiedAt = modifiedAt;
    req.data.modifiedBy = modifiedBy;
 
  });

    this.on("CREATE", Dealers, async (req) => {
        try {
            const data = req.data
            const dealer = await INSERT.into(Dealers).entries(data)
            return {
                data: dealer,
                message: "Dealer created"
            }
        } catch (error) {
            req.error(500, "Server Error")
        }

    })
    this.on("READ", Dealers, async (req) => {
        try {
            const dealer = await SELECT.from(Dealers)
            return {
                data: dealer,
                message: "You can see Dealer"
            }
        } catch (error) {
            req.error(500, "Server Error")
        }
    })
    this.on("UPDATE", Dealers, async (req) => {
        const modifiedAt=new Date()
        const modifiedBy=req.user.id
        req.data.modifiedAt=modifiedAt;
        req.data.modifiedBy=modifiedBy
        try {
            const dealer = await UPDATE(Dealers).set(req.data).where({ id: req.data.id })
            return {
                data: dealer,
                message: "Dealer is updated succesfully"
            }
        }
        catch (error) {
            req.error(500, "Server Error")
        }
    })
    this.on("DELETE", Dealers, async (req) => {
        try {
            await DELETE.from(Dealers).where({ id: req.data.id })
            return {
                message: "Dealer is deleted Succesfully"
            }
        }
        catch (error) {
            req.error(500, "Server Error")
        }
    })

    //Validation for order 
    this.before('CREATE', Orders, async (req) => {
        const { quantity,status } = req.data;
        const createdAt=new Date();
        const createdBy=req.user.id;
        const modifiedAt=new Date();
        const modifiedBy=req.user.id;
        if (quantity < 1) {
            req.error("Invalid quantity")
        }
        if (status === "Placed") {
            req.error("Your order is already placed")
        }
        req.data.createdAt=createdAt;
        req.data.createdBy=createdBy;
        req.data.modifiedAt=modifiedAt;
        req.data.modifiedBy=modifiedBy;
    })

    this.on("CREATE", Orders, async (req) => {
        try {
            const data = req.data
            const order = await INSERT.into(Orders).entries(data)
            return {
                data: order,
                message: "Order created"
            }
        } catch (error) {
            req.error(500, "Server Error")
        }
    })

    this.on("READ", Orders, async (req) => {
        try {
            const vehicle = await SELECT.from(Orders)
            return {
                data: vehicle,
                message: "Your Order is there"
            }
        } catch (error) {
            req.error(500, "Server Error")
        }
    })

    this.on("UPDATE", Orders, async (req) => {
        try {
            const order = await UPDATE(Orders).set(req.data).where({ id: req.data.id })
            return {
                data: order,
                message: "Order is updated succesfully"
            }
        }
        catch (error) {
            req.error(500, "Server Error")
        }
    })

    this.on("DELETE", Orders, async (req) => {
        try {
            await DELETE.from(Orders).where({ id: req.data.id })
            return {
                message: "Order is deleted Succesfully"
            }
        }
        catch (error) {
            req.error(500, "Server Error")
        }
    })

    this.before('CREATE', 'State_taxes', (req) => {

        const { name, tax, prefix} = req.data;
        const createdAt=new Date();
        const createdBy=req.user.id;

        if (!name) {
            req.error("State name is mandatory");
        }

        if (tax <= 0) {
            req.error("Tax must be greater than 0");
        }

        if (prefix && prefix.length !== 2) {
            req.error("Prefix must be exactly 2 characters");
        }
        req.data.createdAt=createdAt;
        req.data.createdBy=createdBy;

    });

    this.on("CREATE", State_taxes, async (req) => {
        try {
            const data = req.data
            const state_tax = await INSERT.into(State_taxes).entries(data)
            return {
                data: state_tax,
                message: "State is created with tax"
            }
        } catch (error) {
            req.error(500, "Server Error")
        }

    })

    this.on("READ", State_taxes, async (req) => {
        try {
            const state_tax = await SELECT.from(State_taxes)
            return {
                data: state_tax,
                message: "State with tax is there"
            }
        } catch (error) {
            req.error(500, "Server Error")
        }
    })

    this.on("UPDATE", State_taxes, async (req) => {
        const modifiedAt=new Date();
        const modifiedBy=req.user.id;
        req.data.modifiedAt=modifiedAt;
        req.data.modifiedBy=modifiedBy;
        try {
            const state_tax = await UPDATE(State_taxes).set(req.data).where({ id: req.data.id })
            return {
                data: state_tax,
                message: "State_tax is updated succesfully"
            }
        }
        catch (error) {
            req.error(500, "Server Error")
        }
        
    })

    this.on("DELETE", State_taxes, async (req) => {
        try {
            
          const state=  await DELETE.from(State_taxes).where({ name: req.data.name })
          console.log(state)
            return {
                message: "State_tax is deleted Succesfully"
            }
        }
        catch (error) {
            req.error(500, "Server Error")
        }
    })

    this.before('CREATE', 'Payments', (req) => {       
        const { Amount, paymentMethod, paymentStatus, order_id } = req.data;
        const createdAt=new Date();
        const createdBy=req.user.id;
        const modifiedAt=new Date();
        const modifiedBy=req.user.id
        req.data.createdAt=createdAt;
        req.data.createdBy=createdBy;
        req.data.modifiedAt=modifiedAt;
        req.data.modifiedBy=modifiedBy;
        if (!Amount || Amount <= 0) {
            req.error("Payment amount must be greater than 0");
        }

        if (!paymentMethod) {
            req.error("Payment method is required");
        }

        if (!paymentStatus) {
            req.error("Payment status is required");
        }

        if (!order_id) {
            req.error("Order reference is required");
        }
       
    });
    this.on("CREATE", Payments, async (req) => {
        try {
            const data = req.data
            const payment = await INSERT.into(Payments).entries(data)
            return {
                data: payment,
                message: "Payment is created"
            }
        } catch (error) {
            req.error(500, "Server Error")
        }

    })

    this.on("READ", Payments, async (req) => {
        try {
            const payment = await SELECT.from(Payments)
            return {
                data: payment,
                message: "You can see Payments"
            }
        } catch (error) {
            req.error(500, "Server Error")
        }
    })

    this.on("UPDATE", Payments, async (req) => {
         const modifiedAt=new Date();
        const modifiedBy=req.user.id
        req.data.modifiedAt=modifiedAt;
        req.data.modifiedBy=modifiedBy;
        try {
            const payment = await UPDATE(Payments).set(req.data).where({ id: req.data.id })
            return {
                data: payment,
                message: "Payment is updated succesfully"
            }
        }
        catch (error) {
            req.error(500, "Server Error")
        }
    })

    this.on("DELETE", Payments, async (req) => {
        try {
            await DELETE.from(Payments).where({ id: req.data.id })
            return {
                message: "Payment is deleted Succesfully"
            }
        }
        catch (error) {
            req.error(500, "Server Error")
        }
    })

    this.before('CREATE', 'Deliveries', (req) => {
        const createdAt=new Date();
        const createdBy=req.user.id;
        const modifiedAt=new Date();
        const modifiedBy=req.user.id;
        req.data.createdAt=createdAt;
        req.data.createdBy=createdBy;
        req.data.modifiedAt=modifiedAt;
        req.data.modifiedBy=modifiedBy;

        const { deliveryDate, deliveryStatus, order_id } = req.data;

        if (!deliveryDate) {
            req.error("Delivery date is required");
        }

        if (!deliveryStatus) {
            req.error("Delivery status is required");
        }

        if (!order_id) {
            req.error("Order reference is mandatory");
        }

    });

    this.on("CREATE", Deliveries, async (req) => {
        try {
            const data = req.data
            const delivery = await INSERT.into(Deliveries).entries(data)
            return {
                data: delivery,
                message: "Delivery created"
            }
        } catch (error) {
            req.error(500, "Server Error")
        }

    })

    this.on("READ", Deliveries, async (req) => {
        try {
            const delivery = await SELECT.from(Deliveries)
            return {
                data: delivery,
                message: "You can see Deliveries"
            }
        } catch (error) {
            req.error(500, "Server Error")
        }
    })

    this.on("UPDATE", Deliveries, async (req) => {
        try {
            const delivery = await UPDATE(Deliveries).set(req.data).where({ id: req.data.id })
            return {
                data: delivery,
                message: "Delivery is updated succesfully"
            }
        }
        catch (error) {
            req.error(500, "Server Error")
        }
    })

    this.on("DELETE", Deliveries, async (req) => {
        try {
            await DELETE.from(Deliveries).where({ id: req.data.id })
            return {
                message: "Delivery is deleted Succesfully"
            }
        }
        catch (error) {
            req.error(500, "Server Error")
        }
    })

    this.on('getFullAddress', async (req) => {
 
    const { dealerId } = req.data;
 
    const dealer = await SELECT.one.from(Dealers)
      .where({ id: dealerId });
 
    if (!dealer) {
      return "Dealer not found";
    }
    const location = dealer.locations;
    const result = await addressSrv.send({
      method: 'GET',
      path: `odata/v4/map/getLocationDetails(address='${location}')`
    });
    console.log(result)
    return result;
  });
})