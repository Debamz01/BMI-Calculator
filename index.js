const express = require("express");

const bodyParser = require("body-parser");

const app = express();

const port = 3000;

app.use(bodyParser.urlencoded({extended: true}));



app.get("/", function (req, res) {
    res.sendFile(__dirname + "/index.html")
})

app.post("/", function(req, res) {
    var weight = Number(req.body.weight);
    var height = Number(req.body.height); 
var bmi = Math.round(weight / (height * height));

res.send("Your body mass index is " + bmi);

})

app.listen(port, function () {
    console.log("Server is running on port", port);
    
})
