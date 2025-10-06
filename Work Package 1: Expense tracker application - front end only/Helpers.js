// Array stores the expenses
let expenseList = [];

function displayArray(){
    expenseList = JSON.parse(localStorage.getItem("expenseList"))
    if(expenseList !== null) {
        console.log(expenseList)
    }
}

// Adds an expense objects to expenseList and saves array to local storage
function addExpense(expenseName, expensePrice){
    expenseList = JSON.parse(localStorage.getItem("expenseList"))
    if(expenseList == null){
        console.log("Array does not exist in storage. Initialising now.")
        expenseList = []
        localStorage.setItem("expenseList", JSON.stringify(expenseList))
    }
    let expense = {
        name: expenseName,
        price: expensePrice
    }
    console.log(expense)
    expenseList.push(expense);
    localStorage.setItem("expenseList", JSON.stringify(expenseList))
    console.log(expense)
    console.log(expenseList)
}

// Updates expense cost
function updateItem(newName, newCost, index) {
    expenseList = JSON.parse(localStorage.getItem("expenseList"))
    expenseList[index].name = newName;
    expenseList[index].price = parseFloat(newCost).toFixed(2);
    localStorage.setItem("expenseList", JSON.stringify(expenseList))
}

// Deletes an object from the list
function deleteExpense(index) {
    console.log("Deleting index " + index)
    expenseList = JSON.parse(localStorage.getItem("expenseList"))
    expenseList.splice(index, 1)
    localStorage.setItem("expenseList", JSON.stringify(expenseList))
}


// Calculates the total price of all items in the expense tracker
function totalPrice() {
    let total = 0;
    for (let i = 0; i < expenseList.length; i++) {
        total += parseFloat(expenseList[i].price);
    }
    return total;3
}