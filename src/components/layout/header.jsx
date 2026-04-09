import { LogOut, Settings, User } from "lucide-react"
import { Role } from "../helpers/role"
import { Theme } from "../helpers/theme"
import { Avatar, AvatarImage } from "../ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { SidebarTrigger } from "../ui/sidebar"
import { Link } from "react-router-dom"

const Header = () => {
  return (
    <header className="sticky top-0 z-10 flex w-full items-center justify-between bg-background p-4">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <div>
          <h1 className="text-lg font-semibold sm:text-sm md:text-lg">
            Welcome Back,Payal
          </h1>
          <p className="text-xs text-muted-foreground italic md:text-sm">
            Track your spending, Manage your budget and Increase your{" "}
            <span className="font-semibold text-primary dark:text-[#3deebc]">
              savings
            </span>
            .
          </p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Theme />
        <span className="hidden md:inline">
          <Role />
        </span>
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Avatar>
              <AvatarImage src="https://avatars.githubusercontent.com/u/1486366" />
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent sideOffset={10}>
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link to="/profile">
                <User className="mr-2 h-[1.2rem] w-[1.2rem]" />
                Profile
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/settings">
                <Settings className="mr-2 h-[1.2rem] w-[1.2rem]" />
                Settings
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}

export default Header
