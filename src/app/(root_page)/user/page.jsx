"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Ticket,
  ShoppingBag,
  Heart,
  Calendar,
  MapPin,
  TrendingUp,
  Star,
} from "lucide-react";
import Link from "next/link";

export default function UserDashboard() {
  const recentTickets = [
    {
      id: 1,
      eventTitle: "Premier League Final",
      eventDate: "2024-05-15",
      venue: "Wembley Stadium",
      status: "confirmed",
      image: "/placeholder.svg?height=100&width=150",
    },
    {
      id: 2,
      eventTitle: "Cricket World Cup",
      eventDate: "2024-06-20",
      venue: "Lord's Cricket Ground",
      status: "confirmed",
      image: "/placeholder.svg?height=100&width=150",
    },
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: "Tennis Championship",
      date: "2024-07-10",
      venue: "Wimbledon",
      price: "From $100",
      image: "/placeholder.svg?height=100&width=150",
    },
    {
      id: 2,
      title: "Basketball Finals",
      date: "2024-08-15",
      venue: "Madison Square Garden",
      price: "From $80",
      image: "/placeholder.svg?height=100&width=150",
    },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-[#00453e] to-[#006b5e] text-white rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-2">Welcome back, John!</h2>
        <p className="text-white/90">
          Here's what's happening with your tickets and favorite events.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Total Tickets
                </p>
                <p className="text-2xl font-bold text-gray-900">8</p>
              </div>
              <Ticket className="h-8 w-8 text-[#00453e]" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Total Orders
                </p>
                <p className="text-2xl font-bold text-gray-900">12</p>
              </div>
              <ShoppingBag className="h-8 w-8 text-[#00453e]" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Favorites</p>
                <p className="text-2xl font-bold text-gray-900">5</p>
              </div>
              <Heart className="h-8 w-8 text-[#00453e]" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Spent</p>
                <p className="text-2xl font-bold text-gray-900">$680</p>
              </div>
              <TrendingUp className="h-8 w-8 text-[#00453e]" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Tickets */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Tickets</CardTitle>
                <CardDescription>Your latest ticket purchases</CardDescription>
              </div>
              <Link href="/user/tickets">
                <Button variant="outline" size="sm" className="bg-transparent">
                  View All
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentTickets.map((ticket) => (
              <div
                key={ticket.id}
                className="flex items-center space-x-4 p-3 border rounded-lg"
              >
                <div className="w-16 h-12 bg-gray-200 rounded">
                  <img
                    src={ticket.image || "/placeholder.svg"}
                    alt={ticket.eventTitle}
                    className="w-full h-full object-cover rounded"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {ticket.eventTitle}
                  </p>
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <Calendar className="h-3 w-3" />
                    <span>{ticket.eventDate}</span>
                    <MapPin className="h-3 w-3" />
                    <span>{ticket.venue}</span>
                  </div>
                </div>
                <Badge className="bg-green-500">{ticket.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recommended Events */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recommended for You</CardTitle>
                <CardDescription>Events you might like</CardDescription>
              </div>
              <Link href="/events">
                <Button variant="outline" size="sm" className="bg-transparent">
                  Browse All
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                className="flex items-center space-x-4 p-3 border rounded-lg"
              >
                <div className="w-16 h-12 bg-gray-200 rounded">
                  <img
                    src={event.image || "/placeholder.svg"}
                    alt={event.title}
                    className="w-full h-full object-cover rounded"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {event.title}
                  </p>
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <Calendar className="h-3 w-3" />
                    <span>{event.date}</span>
                    <MapPin className="h-3 w-3" />
                    <span>{event.venue}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-[#00453e]">
                    {event.price}
                  </p>
                  <Button
                    size="sm"
                    className="mt-1 bg-[#00453e] hover:bg-[#003530]"
                  >
                    Book
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Frequently used features</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link href="/user/tickets">
              <Button
                variant="outline"
                className="w-full h-20 flex-col bg-transparent"
              >
                <Ticket className="h-6 w-6 mb-2" />
                <span className="text-sm">My Tickets</span>
              </Button>
            </Link>
            <Link href="/user/orders">
              <Button
                variant="outline"
                className="w-full h-20 flex-col bg-transparent"
              >
                <ShoppingBag className="h-6 w-6 mb-2" />
                <span className="text-sm">Order History</span>
              </Button>
            </Link>
            <Link href="/user/favorites">
              <Button
                variant="outline"
                className="w-full h-20 flex-col bg-transparent"
              >
                <Heart className="h-6 w-6 mb-2" />
                <span className="text-sm">Favorites</span>
              </Button>
            </Link>
            <Link href="/user/profile">
              <Button
                variant="outline"
                className="w-full h-20 flex-col bg-transparent"
              >
                <Star className="h-6 w-6 mb-2" />
                <span className="text-sm">Profile</span>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
