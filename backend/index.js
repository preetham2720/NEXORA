const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))

const mail = "test@gmail.com"
const pass = "12345"

app.post("/login",(req,res) => {
    if(req.body.mail === mail && req.body.pass === pass){
        res.send(true)
    }else{
        res.send(false)
    }
})

// Local development
if (require.main === module) {
    app.listen(8000, function () {
        console.log("Starting Server");
    });
}

// Vercel deployment
module.exports = app;