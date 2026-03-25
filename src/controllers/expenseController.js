import Expense from "../models/Expense.js";

export const createExpense = async (req,res) => {
    try{
        const { title, amount, category, date } = req.body;

        const expense = new Expense({
            title,
            amount,
            category,
            date
        });

        const savedExpense = await expense.save();

        res.status(201).json({
            message:"Expense created successfully",
            savedExpense
        });
    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
}

// Get all expenses
export const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ createdAt: -1 });

    res.status(200).json({
      message: "Expense fetched successfully",
      expenses
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const updateExpense = async (req,res) => {
    try{
        const updated = await Expense.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new: true}
        );

        res.status(200).json({
            message:"Expense updated successfully",
            updated
        })
    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
}


export const deleteExpense = async (req,res) => {
    try{
        await Expense.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message:"Expense deleted successfully"
        })
    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}