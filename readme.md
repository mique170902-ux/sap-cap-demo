# SAP CAP Demo - Books & Reviews

## Overview

This project is a simple SAP CAP (Cloud Application Programming) application that exposes two related entities, **Books** and **Reviews**, through OData V4 services.

---

## Technologies

- SAP CAP
- Node.js
- SQLite
- OData V4

---

## Project Structure

```
app/
db/
├── schema.cds
├── data/
srv/
├── service.cds
test.http
package.json
```

---

## How to Run the Project

### 1. Install dependencies

```bash
npm install
```

### 2. Start the application

```bash
cds watch
```

or

```bash
cds run
```

### 3. Open in browser

Home page

```
http://localhost:4004
```

OData Service

```
http://localhost:4004/odata/v4/catalog/
```

---

## Entities

### Books

| Field | Type |
|------|------|
| ID | Integer (Key) |
| title | String |
| author | String |

### Reviews

| Field | Type |
|------|------|
| ID | Integer (Key) |
| book | Association to Books |
| rating | Integer |
| comment | String |

---

## Entity Relationship

A **Book** can have **many Reviews**.

```
Books (1)
   |
   |------< Reviews (Many)
```

The relationship is implemented using:

- Composition
- Association

```cds
entity Books {
    key ID : Integer;
    title : String;
    author : String;

    reviews : Composition of many Reviews
                on reviews.book = $self;
}

entity Reviews {
    key ID : Integer;
    book : Association to Books;
    rating : Integer;
    comment : String;
}
```

---

## OData APIs

### Get all Books

```
GET /odata/v4/catalog/Books
```

### Get all Reviews

```
GET /odata/v4/catalog/Reviews
```

### Get one Book

```
GET /odata/v4/catalog/Books(3)
```

### Filter Reviews

```
GET /odata/v4/catalog/Reviews?$filter=rating ge 4
```

### Sort Books

```
GET /odata/v4/catalog/Books?$orderby=title asc
```

### Select specific fields

```
GET /odata/v4/catalog/Books?$select=title,author
```

### Expand related Reviews

```
GET /odata/v4/catalog/Books?$expand=reviews
```

### Create Book

```
POST /odata/v4/catalog/Books
```

Example Body

```json
{
    "ID": 11,
    "title": "Fantastic Beasts",
    "author": "J.K. Rowling"
}
```

### Update Book

```
PATCH /odata/v4/catalog/Books(11)
```

Example Body

```json
{
    "title": "Fantastic Beasts and Where to Find Them"
}
```

### Delete Book

```
DELETE /odata/v4/catalog/Books(11)
```

---

## API Testing

All OData requests are available in:

```
test.http
```

The project uses the VS Code **REST Client** extension to test:

- GET
- POST
- PATCH
- DELETE
- $filter
- $orderby
- $select
- $expand

---

## Sample Data

The project contains sample data for:

- Harry Potter series
- The Hobbit
- The Lord of the Rings
- Romeo and Juliet  

Managed Aspect
Both Books and Reviews use the managed aspect from @sap/cds/common.
CAP automatically maintains:
createdAt
createdBy
modifiedAt
modifiedBy
Relationship

The project demonstrates both Composition and Association.

Books → Reviews uses Composition, so deleting a Book also deletes its Reviews.
Reviews → Books uses Association, allowing each Review to reference its parent Book.

Thanks 4 watching!