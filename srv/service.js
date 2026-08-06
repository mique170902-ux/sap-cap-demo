const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {

    const { Books, Reviews } = this.entities;

    this.before('CREATE', Books, async (req) => {

        if (!req.data.author) {
            req.error(400, 'Author is required.');
        }

        const existing = await SELECT.one.from(Books)
            .where({ title: req.data.title });

        if (existing) {
            req.error(400, 'Book title already exists.');
        }

    });

    this.before('CREATE', Reviews, async (req) => {

        if (req.data.rating < 1 || req.data.rating > 5) {
            req.error(400, 'Rating must be between 1 and 5.');
        }

        const book = await SELECT.one.from(Books)
            .where({ ID: req.data.book_ID });

        if (!book) {
            req.error(400, 'Book does not exist.');
        }

        if (!req.data.comment || req.data.comment.length < 10) {
            req.error(400, 'Comment must contain at least 10 characters.');
        }

    });

});