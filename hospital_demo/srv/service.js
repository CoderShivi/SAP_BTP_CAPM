const cds=require('@sap/cds');

module.exports=cds.service.impl(async function(){
    const {Patients}=this.entities;
    const {Doctors}=this.entities;
    const {Appointments}=this.entities;

    this.before('CREATE',Patients,(req)=>{
        console.log("Before operation will trigger")
        const {name}=req.data
        const {age}=req.data
        if(!name){
            req.error("Name must be required")
        }
        if(age<1 || age>120){
           req.error("Invalid Age")
        }
    })

    this.before('CREATE',Doctors,(req)=>{
        const {name}=req.data
        const {specialization}=req.data        
        
        if(!name || !specialization){
            req.error("Name and specialization must be required")
        }

    })
    
   this.before('CREATE',Appointments,(req)=>{
    const date=new Date(req.data.date)
    const today= new Date()
    if(date<today){
        req.error("Date cannot be past")
    }
   })   

   this.on('BookAppointments',async(req)=>{
    const {p_id,d_id}=req.data
   })
})