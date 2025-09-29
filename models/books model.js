import mongoose from "mongoose";

const BooksSchema = new mongoose.Schema({
    Name: { type: String, required: true },
    date: { type: Number, required: true },
    price: { type: String, required: true },
    Subject: { type: String, required: true },

}, { minimize: false })

const BooksModel = mongoose.model.Books || mongoose.model("Books", BooksSchema)

export default BooksModel;