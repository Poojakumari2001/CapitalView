import { Route, Routes } from "react-router-dom"
import Layout from "./components/layout/layout"
import Dashboard from "./contents/dashboard/dashboard"
import Transaction from "./contents/transactions"
import Settings from "./contents/settings"
import Budgets from "./contents/budgets"
import HelpSupport from "./contents/help_support"
import Notifications from "./contents/notifications"
import AccountsCard from "./contents/accounts"
import Profile from "./contents/profile"
export function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="transactions" element={<Transaction />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="help-support" element={<HelpSupport />} />
        <Route path="budgets" element={<Budgets />} />
        <Route path="settings" element={<Settings />} />
        <Route path="accounts" element={<AccountsCard />} />
        <Route path="profile" element={<Profile />} />
      </Route>
    </Routes>
  )
}
export default App
