const {Book} = require("../model/book.model")

const handleBookStoreController = async (req, res) => {
    try {
        const body = req.body;
        if(
            !body.BookName || 
            !body.BookTitle || 
            !body.BookAuthor || 
            !body.SellerPrice
        ){
            return res
            .status(400)
            .json({ Message: "All fields are required", Success: false});    
        }

        const bookAdd = await Book.insertOne(body);
        if(bookAdd){
            return res
            .status(201)
            .json({ Message: "Data Created Successfully ", Success: true , Id: bookAdd?._id});    
        }
        console.log("bookAdd", bookAdd);
     }
     catch (error){
        return res.status(500).json({ Message: error.message, Success: false});

     }
};

module.exports ={handleBookStoreController};