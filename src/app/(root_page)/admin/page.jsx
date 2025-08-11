import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Users,
  Calendar,
  Ticket,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Eye,
  MoreHorizontal,
} from "lucide-react";

export default function AdminDashboard() {
  const stats = [
    {
      title: "Total Revenue",
      value: "$45,231.89",
      change: "+20.1%",
      trend: "up",
      icon: DollarSign,
    },
    {
      title: "Active Events",
      value: "156",
      change: "+12.5%",
      trend: "up",
      icon: Calendar,
    },
    {
      title: "Tickets Sold",
      value: "12,234",
      change: "+8.2%",
      trend: "up",
      icon: Ticket,
    },
    {
      title: "Total Users",
      value: "8,549",
      change: "+5.7%",
      trend: "up",
      icon: Users,
    },
  ];

  const recentEvents = [
    {
      id: 1,
      name: "Premier League Final",
      vendor: "Sports Events Ltd",
      date: "2024-05-15",
      ticketsSold: 1250,
      revenue: "$62,500",
      status: "active",
    },
    {
      id: 2,
      name: "Cricket World Cup",
      vendor: "Cricket Pro",
      date: "2024-06-20",
      ticketsSold: 890,
      revenue: "$66,750",
      status: "active",
    },
    {
      id: 3,
      name: "Tennis Championship",
      vendor: "Tennis Masters",
      date: "2024-07-10",
      ticketsSold: 650,
      revenue: "$65,000",
      status: "pending",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Welcome back! Here's what's happening with your platform.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                {stat.value}
              </div>
              <div className="flex items-center space-x-1 text-xs">
                {stat.trend === "up" ? (
                  <TrendingUp className="h-3 w-3 text-green-500" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-500" />
                )}
                <span
                  className={
                    stat.trend === "up" ? "text-green-500" : "text-red-500"
                  }
                >
                  {stat.change}
                </span>
                <span className="text-gray-500">from last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Events */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Events</CardTitle>
              <CardDescription>
                Latest events created on the platform
              </CardDescription>
            </div>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentEvents.map((event) => (
              <div
                key={event.id}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <div>
                      <h3 className="font-medium text-gray-900">
                        {event.name}
                      </h3>
                      <p className="text-sm text-gray-500">by {event.vendor}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                    <span>Date: {event.date}</span>
                    <span>Sold: {event.ticketsSold}</span>
                    <span>Revenue: {event.revenue}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge
                    variant={
                      event.status === "active" ? "default" : "secondary"
                    }
                    className={event.status === "active" ? "bg-[#00453e]" : ""}
                  >
                    {event.status}
                  </Badge>
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Event Management</CardTitle>
            <CardDescription>Manage all events on the platform</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Button className="w-full bg-[#00453e] hover:bg-[#003530]">
                View All Events
              </Button>
              <Button variant="outline" className="w-full bg-transparent">
                Pending Approvals
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Vendor Management</CardTitle>
            <CardDescription>
              Manage vendors and their permissions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Button className="w-full bg-[#00453e] hover:bg-[#003530]">
                View All Vendors
              </Button>
              <Button variant="outline" className="w-full bg-transparent">
                New Applications
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Financial Overview</CardTitle>
            <CardDescription>Track payments and commissions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Button className="w-full bg-[#00453e] hover:bg-[#003530]">
                View Payments
              </Button>
              <Button variant="outline" className="w-full bg-transparent">
                Generate Report
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
