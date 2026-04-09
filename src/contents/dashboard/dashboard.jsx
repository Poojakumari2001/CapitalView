import BalanceChart from "./BalanceOverTime"
import Budgets from "./BudgetCard"
import RecentTransactions from "./RecentTransactions"
import SummaryCards from "./SummaryCard"
import CurrentMonthSpendingPie from "./MonthlySpendingPie"
import FinancialLiteracyCard from "./QuoteCard"
const Dashboard = () => {
  return (
    <div>
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-4">
        <div className="order-1 xl:order-0 xl:col-span-3">
          <SummaryCards />
        </div>

        <div className="order-5 xl:order-0 xl:row-span-3">
          <Budgets />
        </div>
        <div className="order-3 xl:order-0 xl:col-span-2">
          <BalanceChart />
        </div>

        <div className="order-2 xl:order-0">
          <RecentTransactions />
        </div>

        <div className="order-4 xl:order-0 xl:col-span-2">
          <CurrentMonthSpendingPie />
        </div>

        <div className="order-6 xl:order-0">
          <FinancialLiteracyCard />
        </div>
      </div>
    </div>
  )
}

export default Dashboard
