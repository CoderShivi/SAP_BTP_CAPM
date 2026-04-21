using {test} from '../db/schema';

@impl:'srv/shivani.js'
@requires:'shivani'
service MyService {

    entity Vehicles as projection  on test.Vehicles;


}