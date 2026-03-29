import Budget from "../models/Budget.js";
import Expense from "../models/Expense.js"

export const setBudget = async (req,res) => {
    try{
        const { amount } = req.body;
        

        let budget = await Budget.findOne();

        if(budget){
            budget.amount = amount;
            await budget.save();
        }else{
            budget = new Budget({ amount });
            await budget.save();
        }

        res.status(200).json({
            message:'Budget fetched successfully',
            budget
        })
    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
}

export const getBudgetSummary = async (req, res) => {
    try{
        const budget = await Budget.findOne();

        const expenses = await Expense.find();

        const totalSpent = expenses.reduce(
            (sum, exp) => sum + exp.amount,0
        );

        const remaining = budget ? budget.amount - totalSpent : 0;

        res.status(200).json({
            budget: budget ? budget.amount : 0,
            spent: totalSpent,
            remaining
        });
    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}