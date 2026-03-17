namespace hospital.srv;

using {hospital.db as db} from '../db/schema';

service hospitalService {
    entity Patients      as projection on db.Patients;
    entity Doctors       as projection on db.Doctors;
    entity Appointments  as projection on db.Appointments;
    entity Prescriptions as projection on db.Prescriptions;
    entity Medicines     as projection on db.Medicines;

    action BookAppointments(p_id:String,d_id:String);

}

