import ExpenseForm from "../components/ExpenseForm";
import { useTheme } from "../context/ThemeContext";


function AddExpensepage(){
    const { theme } = useTheme();
    return(
        <main className={`add-expense-page ${theme}`}>

        <ExpenseForm/>
        </main>
    )
}

export default AddExpensepage;