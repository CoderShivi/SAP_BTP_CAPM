const cds=require('@sap/cds');

module.exports=cds.service.impl(async function(){
    const edmx=await cds.connect.to('API_BUSINESS_PARTNER');
    const {Emails,FaxNumber,Employee}=this.entities;
    
    this.on("READ",Emails,async(req)=>{
        const data=await edmx.run(req.query);
        return data;
    })

    this.on("READ",FaxNumber,async(req)=>{
        const data=await edmx.run(req.query);
        return data;
    })
     this.on("READ",Employee,async(req)=>{
        const data=await edmx.run(req.query);
        return data;
    })

    
})