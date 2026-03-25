import express from 'express';
import cors from "cors";
import expenseRoutes from "./routes/expenseRoutes.js";
import budgetRoutes from "./routes/budgetRoutes.js";


const app = express();

app.use(cors());
app.use(express.json())


app.use("/api/expenses",expenseRoutes);
app.use("/api/budget", budgetRoutes);

app.get("/",(req, res)=>{
    res.send("Expense Tracker API running...")
})

export default app;