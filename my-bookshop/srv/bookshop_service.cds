namespace bookshop.srv;
using {  bookshop.db as db } from '../db/bookshopSchema';

service CatalogService {
    entity Books @readonly as projection on db.Books;
    entity Authors @readonly as projection on db.Authors;
    entity Orders @readonly as projection on db.Orders;
}
