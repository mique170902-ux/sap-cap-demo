using { managed } from '@sap/cds/common';

namespace sap.cap.demo;

entity Books : managed {
    key ID : Integer;
    title : String(255);
    author : String(255);

    reviews : Composition of many Reviews
                on reviews.book = $self;
}

entity Reviews : managed {
    key ID : Integer;
    book : Association to Books;
    rating : Integer;
    comment : String(1000);
}