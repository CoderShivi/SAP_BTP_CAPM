namespace std.srv;
using {std as db} from '../db/schema';

@impl: 'srv/audit.js'
@require:'Admin'
service studentService {
    @restrict: [
        {grant :'READ', to:'user'},
    ]
    entity Students  as projection on db.Students;
    action getAuditLogs() returns String;
}