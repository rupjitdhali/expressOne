import express from "express";
import dotenv from "dotenv";
dotenv.config(); //load files from .env

const app = express();
const PORT = process.env.PORT;

//HTTP METHODS
//GET ==> it fetches all the data
//POST ==> it creates the new data
//PUT ==> it updates the existing data
//DELETE ==> it deletes yhe existing data

// Note : Your Browser works only on GET METHODS
//Chrome, Edge, Brave, Fox, Comet

//To Learn All HTTP Methods

//There is tool/platform name as POSTMAN
//In POSTMAN you can try all http methods

// My service is to fetch all the data
// Now every service after http method
 


app.get('/', (req, res) => {
    try {
         // .json will convert your object into json
        ///
        let a = 10;
        console.log(a)


        res.status(200).json({ msg: 'Hello CFI', num: a })
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: error })
    }
})

app.get('/class', (req, res) =>{
    try {
        res.status(200).json({ msg: "This is CFI classroom" })
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: error})
    }
})

app.listen(PORT, () => {
    console.log(`Server Chalu ho gya http://localhost:${PORT}`)
})