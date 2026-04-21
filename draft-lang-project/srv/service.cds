namespace draft_lang.srv;
using {draft_lang.db as db} from '../db/schema';

service draft_lang_services {
   entity Students as projection on db.Students; 
}
annotate draft_lang_services.Students with {
  name @Common.Label: '{i18n>name}';
  age @Common.Label: '{i18n>age}';
};
annotate draft_lang_services.Students with  @odata.draft.enabled;