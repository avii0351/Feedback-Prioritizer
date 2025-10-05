// src/components/Header.tsx
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Search, Bell } from "lucide-react";

export function Header() {
  return (
    <header className="flex items-center h-16 px-6 border-b border-gray-200 bg-white sticky top-0 z-10">
      {/* Page Title */}
      <h1 className="text-xl font-semibold text-gray-800">Dashboard</h1>

      {/* Search Bar */}
      <div className="relative ml-auto w-full max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input 
          type="search" 
          placeholder="Search feedback..." 
          className="pl-9" 
        />
      </div>

      {/* Header Icons */}
      <div className="flex items-center space-x-4 ml-4">
        <Bell className="h-5 w-5 text-gray-500 hover:text-gray-800 cursor-pointer" />
        <Avatar className="h-9 w-9">
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarFallback>AD</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}