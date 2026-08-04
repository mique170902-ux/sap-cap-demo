namespace sap.cap.demo;

entity Books {
    key ID    : Integer;
    title     : String(255);
    author    : String(255);

    reviews   : Composition of many Reviews
                  on reviews.book = $self;
}

entity Reviews {
    key ID    : Integer;
    book      : Association to Books;
    rating    : Integer;
    comment   : String(1000);
}