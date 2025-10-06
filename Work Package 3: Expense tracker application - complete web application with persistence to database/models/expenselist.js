const mongoose=require('mongoose');
const expenseListSchema = new mongoose.Schema({
    nameOfExpense:{
        type: String,
        required:true,
    },
    costOfExpense:{
        type: String,
        required: true,
    }
});

module.exports = new mongoose.model("Expense", expenseListSchema);