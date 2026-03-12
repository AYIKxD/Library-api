const express = require("express");
const router = express.Router();

const {
    createBook,
    getAllBooks,
    getBookById,
    updateBook,
    deleteBook,
    searchBooks,
} = require("../controllers/bookController");

// Search route MUST come before /:id so "search" is not treated as an ID
router.get("/search", searchBooks);

router.route("/").get(getAllBooks).post(createBook);

router.route("/:id").get(getBookById).put(updateBook).delete(deleteBook);

module.exports = router;
