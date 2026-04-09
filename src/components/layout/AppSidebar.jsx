import {
  Home,
  Bell,
  Settings,
  User2,
  ChevronUp,
  Plus,
  CircleQuestionMark,
  ListCheck,
  FileClock,
  X,
  LogOut,
  CircleUserRound,
  CircleDollarSign,
} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import { Link } from "react-router"
import { Logo } from "../../assets/logo.jsx"
import { IconLogo } from "../../assets/IconLogo.jsx"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu"
import { useSidebar } from "../ui/sidebar.js"
import { Role } from "../helpers/role.jsx"
import { useRole } from "../providers/role-provider"

const AppSidebar = () => {
  const { state } = useSidebar()
  const { role, toggleSidebar } = useRole()

  const items = [
    {
      title: "Accounts",
      url: "/accounts",
      icon: CircleDollarSign,
    },
    {
      title: "Transactions",
      url: "/transactions",
      icon: ListCheck,
    },
    {
      title: "Budgets",
      url: "/budgets",
      icon: FileClock,
    },

    {
      title: "Notification",
      url: "/notifications",
      icon: Bell,
    },

    // {
    //   title: "Settings",
    //   url: "/settings",
    //   icon: Settings,
    // },
    // {
    //   title: "Help & Support",
    //   url: "/help-support",
    //   icon: CircleQuestionMark,
    // },
  ]

  return (
    <Sidebar collapsible="icon">
      {/* <X
        className="absolute top-8 right-2 cursor-pointer md:hidden"
        onClick={toggleSidebar}
      /> */}
      <SidebarHeader className="py-4">
        <Link to="#">{state === "collapsed" ? <IconLogo /> : <Logo />}</Link>
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link to="/">
                    <Home />
                    <span>Dashboard</span>
                    <span className="md:hidden">
                      <Role />
                    </span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link to={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                  {item.title === "Notification" && (
                    <SidebarMenuBadge>24</SidebarMenuBadge>
                  )}
                </SidebarMenuItem>
              ))}
              {/* {role !== "admin" && (
                <>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link to="/transactions">
                        <ListCheck />
                        <span>Transactions</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link to="/budgets">
                        <FileClock />
                        <span>Budgets</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </>
              )} */}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {role === "admin" && (
          <>
            <SidebarGroup>
              <SidebarGroupLabel>Transactions</SidebarGroupLabel>
              <SidebarGroupAction>
                <Link to="/transactions">
                  <Plus /> <span className="sr-only">Add Transaction</span>
                </Link>
              </SidebarGroupAction>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link to="/transactions">
                        <ListCheck />
                        <span> See All Transactions</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link to="/transactions">
                        <Plus />
                        <span> Add Transaction</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            <SidebarGroup>
              <SidebarGroupLabel>Budgets</SidebarGroupLabel>
              <SidebarGroupAction>
                <Link to="/budgets">
                  <Plus /> <span className="sr-only">Add Budget</span>
                </Link>
              </SidebarGroupAction>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link to="/budgets">
                        <FileClock />
                        <span> See All Budget</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link to="/budgets">
                        <Plus />
                        <span> Add Budget</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </>
        )}
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton>
                  <User2 /> Payal Kumari <ChevronUp className="ml-auto" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link to="/help-support">
                    <CircleQuestionMark />
                    <span>Help & Support</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/settings">
                    <Settings />
                    <span>Settings</span>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}

export default AppSidebar
