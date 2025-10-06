// import dependencies
const express = require("express");
const path = require("path");
// Create a new express application object
const app = express();
const router = express.Router();
//Routes

app.use("/static", express.static("static"));

app.use(express.urlencoded({extended: true}))

app.get("/", (req, res) => {
    let total = totalPrice();
    res.render("index.ejs", {
        expenses: expenseList,
        cost: total,
    })
})
function totalPrice() {
    let total = 0.00;
    for (let i = 0; i < expenseList.length; i++) {
        total += Number(expenseList[i].cost)
    }
    return total.toFixed(2);
}

let expenseList = [];
app.post("/addItem", (req, res) => {
    let expense = {
        expense: req.body.expense,
        cost: parseFloat(req.body.cost).toFixed(2),
    }
    expenseList.push(expense)
    // redirect back to main page (refresh page)
    res.redirect("/")
})

app.post("/deleteItem", (req, res)=> {
    let i = req.body.expense
    expenseList.splice(parseInt(i), 1)
    //console.log(expenseList)
    res.redirect("/")
})

app.post("/updateItem", (req, res)=> {
    let index = req.body.index
    expenseList[index].expense = req.body.newName
    expenseList[index].cost = parseFloat(req.body.cost).toFixed(2)
    res.redirect("/")
})

router.get('/AddItem.html',function(req,res){
    res.sendFile(path.join(__dirname,'static','/AddItem.html'));
});

app.listen(5568, () => {
    console.log("Server is Listening on port 5568");
})
