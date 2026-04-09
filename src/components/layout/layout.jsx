import { SidebarProvider } from "../ui/sidebar"
import AppSidebar from "./AppSidebar"
import Header from "./header"
import Footer from "./footer"

import { Outlet } from "react-router-dom"

export default function Layout() {
  return (
    <>
      <SidebarProvider>
        <AppSidebar />

        <main className="w-full overflow-x-hidden">
          <Header />
          <div className="flex-1 px-4">
            <Outlet />
          </div>
        </main>
      </SidebarProvider>
      {/* <Footer /> */}
    </>
  )
}
