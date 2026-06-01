const express = require('express');
const {handleBookStoreController} = require("../controller/book.controller");

const router = express.Router();

//create request

// http://localhost:8000/book/addbook
router.post("/addbook", handleBookStoreController);


module.exports = router;