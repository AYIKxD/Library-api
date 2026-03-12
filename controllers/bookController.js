const Book = require("../models/Book");

// @desc    Add a new book
// @route   POST /api/books
// @access  Public
const createBook = async (req, res, next) => {
    try {
        const book = await Book.create(req.body);
        res.status(201).json({
            success: true,
            data: book,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all book records
// @route   GET /api/books
// @access  Public
const getAllBooks = async (req, res, next) => {
    try {
        const books = await Book.find();
        res.status(200).json({
            success: true,
            count: books.length,
            data: books,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get book by ID
// @route   GET /api/books/:id
// @access  Public
const getBookById = async (req, res, next) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) {
            return res.status(404).json({
                success: false,
                error: "Book not found",
            });
        }
        res.status(200).json({
            success: true,
            data: book,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update book details
// @route   PUT /api/books/:id
// @access  Public
const updateBook = async (req, res, next) => {
    try {
        const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!book) {
            return res.status(404).json({
                success: false,
                error: "Book not found",
            });
        }
        res.status(200).json({
            success: true,
            data: book,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete book record
// @route   DELETE /api/books/:id
// @access  Public
const deleteBook = async (req, res, next) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);
        if (!book) {
            return res.status(404).json({
                success: false,
                error: "Book not found",
            });
        }
        res.status(200).json({
            success: true,
            message: "Book deleted successfully",
            data: {},
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Search books by title or author
// @route   GET /api/books/search?title=xyz&author=xyz
// @access  Public
const searchBooks = async (req, res, next) => {
    try {
        const { title, author } = req.query;

        let query = {};

        if (title) {
            query.title = { $regex: title, $options: "i" };
        }
        if (author) {
            query.author = { $regex: author, $options: "i" };
        }

        if (!title && !author) {
            return res.status(400).json({
                success: false,
                error: "Please provide a title or author query parameter",
            });
        }

        const books = await Book.find(query);
        res.status(200).json({
            success: true,
            count: books.length,
            data: books,
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createBook,
    getAllBooks,
    getBookById,
    updateBook,
    deleteBook,
    searchBooks,
};
