namespace student.db;
using { Country } from '@sap/cds/common';
entity Student{
    key id : String;
    name : String;
    age : Integer;
    email : String;
    status:String;
}

entity Addresses {
  street  : String;
  town    : String;
  country : Country; //> using reuse type
}