using { sap.cap.demo as db } from '../db/schema';

service CatalogService {

    entity Books
        as projection on db.Books;

    entity Reviews
        as projection on db.Reviews;

}