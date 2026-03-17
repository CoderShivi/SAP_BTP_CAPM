namespace Students.srv;

using {student.db as db} from '../db/schema';

service StudentApi {

    // entity Students as projection on db.Student;
    entity Addresses as projection on db.Addresses;

}
