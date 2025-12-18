"use client"

import React, { useState } from 'react'
import { Search, Bell, User as UserIcon, Menu, Moon, Sun } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useTheme } from '@/components/theme-provider'

interface NavbarProps {
  onToggleSidebar: () => void
}

export function Navbar({ onToggleSidebar }: NavbarProps) {
  const { theme, setTheme } = useTheme()
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)

  const toggleDarkMode = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  const notifications = [
    { id: 1, title: 'New user registered', time: '2 minutes ago', read: false },
    { id: 2, title: 'System update completed', time: '1 hour ago', read: false },
    { id: 3, title: 'Monthly report available', time: '3 hours ago', read: true },
  ]

  return (
    <header className="bg-background border-b border-border h-16 flex items-center justify-between px-6">
      {/* Left side */}
      <div className="flex items-center space-x-4">
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-md hover:bg-muted transition-colors lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        
        {/* Search */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 bg-muted border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent w-64"
          />
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center space-x-4">
        {/* Dark mode toggle */}
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-md hover:bg-muted transition-colors"
        >
          {theme === 'dark' ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-md hover:bg-muted transition-colors relative"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute top-1 right-1 h-2 w-2 bg-destructive rounded-full"></span>
          </button>
          
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-card border border-border rounded-md shadow-lg z-50">
              <div className="p-4 border-b border-border">
                <h3 className="font-semibold text-card-foreground">Notifications</h3>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={cn(
                      "p-4 border-b border-border hover:bg-muted cursor-pointer",
                      !notification.read && "bg-muted/50"
                    )}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium text-card-foreground">
                          {notification.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {notification.time}
                        </p>
                      </div>
                      {!notification.read && (
                        <div className="h-2 w-2 bg-primary rounded-full mt-1"></div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center space-x-2 p-2 rounded-md hover:bg-muted transition-colors"
          >
            <div className="h-8 w-8 bg-primary rounded-full flex items-center justify-center">
              <UserIcon className="h-5 w-5 text-primary-foreground" />
            </div>
          </button>
          
          {showProfile && (
            <div className="absolute right-0 mt-2 w-56 bg-card border border-border rounded-md shadow-lg z-50">
              <div className="p-4 border-b border-border">
                <p className="font-semibold text-card-foreground">John Doe</p>
                <p className="text-sm text-muted-foreground">john.doe@example.com</p>
              </div>
              <div className="p-2">
                <button className="w-full text-left px-3 py-2 text-sm rounded-md hover:bg-muted transition-colors text-card-foreground">
                  Profile
                </button>
                <button className="w-full text-left px-3 py-2 text-sm rounded-md hover:bg-muted transition-colors text-card-foreground">
                  Settings
                </button>
                <button className="w-full text-left px-3 py-2 text-sm rounded-md hover:bg-muted transition-colors text-destructive">
                  Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
