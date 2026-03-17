const cds = require('@sap/cds');
const { INSERT } = require('@sap/cds/lib/ql/cds-ql');

module.exports=cds.service.impl( async function(){
const { Students } = this.entities;

this.before('CREATE',Students,(req)=>{ 
    console.log("Before operation is trigger")
    const {age} =req.data
    console.log(req.data)
    if(age<18){
        req.error('Student age is below 18')
    }    
})

this.on('CREATE',Students,async(req)=>{
    console.log("On operation has been triggered");
    if(!req.data.id){
        req.data.id=cds.utils.uuid()
    }
    console.log(req.data)
    const reqData=req.data
    const insertOperation= await INSERT.into(Students).entries(reqData)
    console.log(insertOperation)
})
})


