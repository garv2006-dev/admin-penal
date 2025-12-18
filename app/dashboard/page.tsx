"use client"

import React from 'react'
import { DashboardLayout } from '@/components/dashboard-layout'
import {
    Users,
    DollarSign,
    ShoppingCart,
    TrendingUp,
    Calendar,
    Download
} from 'lucide-react'
import {
    LineChart,
    Line,
    AreaChart,
    Area,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from 'recharts'

const statsCards = [
    {
        title: 'Total Revenue',
        value: '$45,231',
        change: '+20.1%',
        changeType: 'positive',
        icon: DollarSign,
    },
    {
        title: 'Total Users',
        value: '2,350',
        change: '+180',
        changeType: 'positive',
        icon: Users,
    },
    {
        title: 'Total Orders',
        value: '1,234',
        change: '-19%',
        changeType: 'negative',
        icon: ShoppingCart,
    },
    {
        title: 'Growth Rate',
        value: '12.5%',
        change: '+2.1%',
        changeType: 'positive',
        icon: TrendingUp,
    },
]

const revenueData = [
    { name: 'Jan', revenue: 4000, profit: 2400 },
    { name: 'Feb', revenue: 3000, profit: 1398 },
    { name: 'Mar', revenue: 2000, profit: 9800 },
    { name: 'Apr', revenue: 2780, profit: 3908 },
    { name: 'May', revenue: 1890, profit: 4800 },
    { name: 'Jun', revenue: 2390, profit: 3800 },
    { name: 'Jul', revenue: 3490, profit: 4300 },
]

const userActivityData = [
    { name: 'Mon', users: 400, active: 240 },
    { name: 'Tue', users: 300, active: 139 },
    { name: 'Wed', users: 200, active: 380 },
    { name: 'Thu', users: 278, active: 390 },
    { name: 'Fri', users: 189, active: 480 },
    { name: 'Sat', users: 239, active: 380 },
    { name: 'Sun', users: 349, active: 430 },
]

const salesByCategory = [
    { name: 'Electronics', value: 400, color: '#3b82f6' },
    { name: 'Clothing', value: 300, color: '#10b981' },
    { name: 'Food', value: 300, color: '#f59e0b' },
    { name: 'Books', value: 200, color: '#ef4444' },
]

const recentOrders = [
    { id: '#3210', customer: 'John Doe', amount: '$89.00', status: 'Completed', date: '2024-01-15' },
    { id: '#3209', customer: 'Jane Smith', amount: '$156.00', status: 'Processing', date: '2024-01-15' },
    { id: '#3208', customer: 'Bob Johnson', amount: '$45.00', status: 'Completed', date: '2024-01-14' },
    { id: '#3207', customer: 'Alice Brown', amount: '$234.00', status: 'Pending', date: '2024-01-14' },
]

export default function DashboardPage() {
    return (
        <DashboardLayout>
            <div className="space-y-6">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold text-foreground">Dashboard Overview</h1>
                    <p className="text-muted-foreground mt-2">Welcome back! Here's what's happening with your business today.</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {statsCards.map((stat, index) => (
                        <div key={index} className="bg-card border border-border rounded-lg p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                                    <p className="text-2xl font-bold text-foreground mt-2">{stat.value}</p>
                                    <div className="flex items-center mt-2">
                                        <span className={`text-sm font-medium ${stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                                            }`}>
                                            {stat.change}
                                        </span>
                                        <span className="text-xs text-muted-foreground ml-2">from last month</span>
                                    </div>
                                </div>
                                <div className="p-3 bg-primary/10 rounded-lg">
                                    <stat.icon className="h-6 w-6 text-primary" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Revenue Chart */}
                    <div className="bg-card border border-border rounded-lg p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-semibold text-foreground">Revenue Overview</h2>
                            <button className="p-2 hover:bg-muted rounded-md transition-colors">
                                <Download className="h-4 w-4" />
                            </button>
                        </div>
                        <ResponsiveContainer width="100%" height={300}>
                            <AreaChart data={revenueData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                                <XAxis dataKey="name" stroke="var(--muted-foreground)" />
                                <YAxis stroke="var(--muted-foreground)" />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'hsl(var(--card))',
                                        border: '1px solid hsl(var(--border))',
                                        borderRadius: '0.5rem'
                                    }}
                                    labelStyle={{ color: 'hsl(var(--foreground))' }}
                                />
                                <Legend />
                                <Area
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke="var(--primary)"
                                    fill="var(--primary)"
                                    fillOpacity={0.6}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="profit"
                                    stroke="var(--accent)"
                                    fill="var(--accent)"
                                    fillOpacity={0.6}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    {/* User Activity Chart */}
                    <div className="bg-card border border-border rounded-lg p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-semibold text-foreground">User Activity</h2>
                            <button className="p-2 hover:bg-muted rounded-md transition-colors">
                                <Calendar className="h-4 w-4" />
                            </button>
                        </div>
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={userActivityData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                                <XAxis dataKey="name" stroke="var(--muted-foreground)" />
                                <YAxis stroke="var(--muted-foreground)" />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'hsl(var(--card))',
                                        border: '1px solid hsl(var(--border))',
                                        borderRadius: '0.5rem'
                                    }}
                                    labelStyle={{ color: 'hsl(var(--foreground))' }}
                                />
                                <Legend />
                                <Line
                                    type="monotone"
                                    dataKey="users"
                                    stroke="var(--primary)"
                                    strokeWidth={2}
                                    dot={{ fill: 'var(--primary)' }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="active"
                                    stroke="var(--accent)"
                                    strokeWidth={2}
                                    dot={{ fill: 'var(--accent)' }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Sales by Category */}
                    <div className="bg-card border border-border rounded-lg p-6">
                        <h2 className="text-lg font-semibold text-foreground mb-6">Sales by Category</h2>
                        <ResponsiveContainer width="100%" height={250}>
                            <PieChart>
                                <Pie
                                    data={salesByCategory}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    // label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="value"
                                >
                                    {salesByCategory.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'hsl(var(--card))',
                                        border: '1px solid hsl(var(--border))',
                                        borderRadius: '0.5rem'
                                    }}
                                    labelStyle={{ color: 'hsl(var(--foreground))' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Recent Orders */}
                    <div className="lg:col-span-2 bg-card border border-border rounded-lg p-6">
                        <h2 className="text-lg font-semibold text-foreground mb-6">Recent Orders</h2>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-border">
                                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Order ID</th>
                                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Customer</th>
                                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Amount</th>
                                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentOrders.map((order, index) => (
                                        <tr key={index} className="border-b border-border hover:bg-muted/50 transition-colors">
                                            <td className="py-3 px-4 text-sm text-foreground">{order.id}</td>
                                            <td className="py-3 px-4 text-sm text-foreground">{order.customer}</td>
                                            <td className="py-3 px-4 text-sm text-foreground">{order.amount}</td>
                                            <td className="py-3 px-4">
                                                <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${order.status === 'Completed' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                                                        order.status === 'Processing' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                                                            order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' : ''
                                                    }`}>
                                                    {order.status}
                                                </span>
                                            </td>
                                            <td className="py-3 px-4 text-sm text-muted-foreground">{order.date}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}
