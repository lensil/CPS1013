// import dependencies
const express = require("express");
const path = require("path");
// Create a new express application object
const app = express();
const router = express.Router();
//Routes
const mongoose = require("mongoose");

const dotenv = require("dotenv");
dotenv.config();

const expenselist = require("./models/expenselist");

app.use("/static", express.static("static"));

app.use(express.urlencoded({extended: true}))

// GET METHOD
app.get("/", (req, res) => {
    expenselist.find({}, (err, expenses) => {
        res.render("index.ejs", { expenseList: expenses });
    });
});


app.post("/addItem", (req, res) => {
    const expense = new expenselist(
        {nameOfExpense: req.body.expense, costOfExpense: req.body.cost
        }
    )
    expense.save();

    // redirect back to main page (refresh page)
    res.redirect("/")
})

app.post("/deleteItem", (req, res)=> {
    let id = req.body.expenseID;
    expenselist.findByIdAndRemove(id, () => {
        res.redirect("/");
    });
})

app.post("/updateItem", (req, res)=> {
    let ID = req.body.index
    expenselist.findByIdAndUpdate(ID, {nameOfExpense: req.body.newName, costOfExpense: req.body.cost
    }, () => {
        res.redirect("/");
    });
})

router.get('/AddItem.html',function(req,res){
    res.sendFile(path.join(__dirname,'static','/AddItem.html'));
});

mongoose.set('strictQuery', false);

mongoose.connect(process.env.DB_CONNECT, { useNewUrlParser: true }, () => {
    console.log("Connected to db!");
    app.listen(5568, () => console.log("Server is Listening on port 5568"));
});
