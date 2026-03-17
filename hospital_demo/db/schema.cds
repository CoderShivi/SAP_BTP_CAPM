namespace hospital.db;

using {
    cuid,
    managed
} from '@sap/cds/common';

entity Patients : cuid, managed {
    name  : String;
    age   : Integer;
    email : String;
    appointments:Association to many Appointments on appointments.patient=$self;
}

entity Doctors : cuid, managed {
    name           : String;
    specialization : String;
    appointments:Association to many Appointments on appointments.doctor=$self;
}

entity Appointments : cuid, managed {
    date          :  Date;
    status        : String enum {
        Pending;
        Confirmed;
        Cancelled;
        Completed;
    };
    patient       : Association to Patients;
    doctor        : Association to Doctors;
    prescriptions : Composition of many Prescriptions
                        on prescriptions.appointment = $self

}

entity Prescriptions : cuid {
    note        : String;
    appointment : Association to Appointments;
    medicines   : Composition of many Medicines
                      on medicines.prescriptions = $self;
}

entity Medicines : cuid {
    name          : String;
    price         : Decimal;
    dosage        : String;
    prescriptions : Association to Prescriptions;
}
