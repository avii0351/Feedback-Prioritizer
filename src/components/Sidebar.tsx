// src/components/Sidebar.tsx
"use client";

import { BrainCircuit, LayoutDashboard, MessageSquare, BarChart3, Settings, LifeBuoy } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Feedback', href: '/dashboard/feedback', icon: MessageSquare },
  { name: 'Insights', href: '/dashboard/insights', icon: BarChart3 },
];

const bottomNavItems = [
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
    { name: 'Help & Support', href: '#', icon: LifeBuoy },
]

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="hidden md:flex flex-col w-64 bg-gray-50 border-r border-gray-200 h-full fixed">
      {/* Header section with the project name */}
      <div className="flex items-center h-16 px-6 border-b border-gray-200">
        <BrainCircuit className="h-7 w-7 text-blue-600" />
        <span className="ml-2 font-bold text-lg text-gray-800">FeedbackAI</span>
      </div>

      <div className="flex-1 flex flex-col justify-between">
        {/* Main Navigation */}
        <nav className="px-4 py-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                pathname === item.href
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <item.icon className="h-5 w-5 mr-3" />
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Bottom Navigation */}
        <nav className="px-4 py-4 border-t border-gray-200">
             {bottomNavItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center px-3 py-2.5 text-sm font-medium rounded-lg text-gray-600 hover:bg-gray-100 hover:text-gray-900"
            >
              <item.icon className="h-5 w-5 mr-3" />
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}