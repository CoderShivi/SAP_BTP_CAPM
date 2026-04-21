const cds=require('@sap/cds');
const { INSERT } = require('@sap/cds/lib/ql/cds-ql');

module.exports=cds.service.impl(async function(){

    const edmx=await cds.connect.to('API_BUSINESS_PARTNER');
    const {Emails,faxNumber}=this.entities;  
    this.on("READ",Emails,async(req)=>{
        const data=await edmx.run(req.query);
        return data;
    })

    this.on("READ",faxNumber,async(req)=>{
        const data=await edmx.run(req.query);
        return data;
    })
    
       this.on("syncFaxData",async(req)=>{ 
       const data=await edmx.run(SELECT.from(faxNumber))  
       console.log("Data",data)
        await INSERT.into(faxNumber).entries(data)
        return "Data stored in hana"
    })           
})