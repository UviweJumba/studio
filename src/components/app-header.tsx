import { GitBranch, Settings, User, ChevronsLeft, ChevronsRight, ChevronsUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menubar, MenubarMenu, MenubarTrigger } from "@/components/ui/menubar";

export function AppHeader() {
  return (
    <header className="flex items-center justify-between h-14 px-4 border-b bg-card text-card-foreground">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-red-500 rounded-full"></span>
            <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
        </div>
        <h1 className="text-lg font-semibold font-headline">EvoDesigner</h1>
        <Menubar className="bg-transparent border-none p-0">
            <MenubarMenu>
                <MenubarTrigger className="p-2 h-auto">File</MenubarTrigger>
            </MenubarMenu>
            <MenubarMenu>
                <MenubarTrigger className="p-2 h-auto">Edit</MenubarTrigger>
            </MenubarMenu>
            <MenubarMenu>
                <MenubarTrigger className="p-2 h-auto">Simulation</MenubarTrigger>
            </MenubarMenu>
            <MenubarMenu>
                <MenubarTrigger className="p-2 h-auto">Optimization</MenubarTrigger>
            </MenubarMenu>
            <MenubarMenu>
                <MenubarTrigger className="p-2 h-auto">Window</MenubarTrigger>
            </MenubarMenu>
            <MenubarMenu>
                <MenubarTrigger className="p-2 h-auto">Help</MenubarTrigger>
            </MenubarMenu>
        </Menubar>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon"><ChevronsLeft className="w-5 h-5" /></Button>
        <Button variant="ghost" size="icon"><ChevronsRight className="w-5 h-5" /></Button>
        <Button variant="ghost" size="icon"><ChevronsUpDown className="w-5 h-5" /></Button>
        <Button variant="ghost" size="icon">
          <Settings className="w-5 h-5" />
          <span className="sr-only">Settings</span>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" className="overflow-hidden rounded-full">
              <User className="w-5 h-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Billing</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
