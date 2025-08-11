import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  Trash2,
  Calendar,
  MapPin,
  Users,
} from "lucide-react";

export default function AdminEvents() {
  const events = [
    {
      id: 1,
      name: "Premier League Final",
      vendor: "Sports Events Ltd",
      date: "2024-05-15",
      location: "Wembley Stadium",
      category: "Football",
      ticketsSold: 1250,
      totalTickets: 1500,
      revenue: "$62,500",
      status: "active",
      image: "/placeholder.svg?height=100&width=150",
    },
    {
      id: 2,
      name: "Cricket World Cup",
      vendor: "Cricket Pro",
      date: "2024-06-20",
      location: "Lord's Cricket Ground",
      category: "Cricket",
      ticketsSold: 890,
      totalTickets: 1200,
      revenue: "$66,750",
      status: "active",
      image: "/placeholder.svg?height=100&width=150",
    },
    {
      id: 3,
      name: "Tennis Championship",
      vendor: "Tennis Masters",
      date: "2024-07-10",
      location: "Centre Court",
      category: "Tennis",
      ticketsSold: 650,
      totalTickets: 800,
      revenue: "$65,000",
      status: "pending",
      image: "/placeholder.svg?height=100&width=150",
    },
    {
      id: 4,
      name: "Basketball Finals",
      vendor: "Hoops Events",
      date: "2024-08-05",
      location: "Madison Square Garden",
      category: "Basketball",
      ticketsSold: 0,
      totalTickets: 2000,
      revenue: "$0",
      status: "draft",
      image: "/placeholder.svg?height=100&width=150",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Events Management
          </h1>
          <p className="text-gray-600 mt-1">
            Manage all events on the platform
          </p>
        </div>
        <Button className="bg-[#00453e] hover:bg-[#003530]">
          <Plus className="h-4 w-4 mr-2" />
          Add Event
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input placeholder="Search events..." className="pl-10" />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Events Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {events.map((event) => (
          <Card key={event.id} className="overflow-hidden">
            <div className="aspect-video bg-gray-200">
              <img
                src={event.image || "/placeholder.svg"}
                alt={event.name}
                className="w-full h-full object-cover"
              />
            </div>
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg line-clamp-1">
                  {event.name}
                </CardTitle>
                <Badge
                  variant={
                    event.status === "active"
                      ? "default"
                      : event.status === "pending"
                      ? "secondary"
                      : "outline"
                  }
                  className={event.status === "active" ? "bg-[#00453e]" : ""}
                >
                  {event.status}
                </Badge>
              </div>
              <CardDescription>by {event.vendor}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="h-4 w-4" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="h-4 w-4" />
                  <span className="line-clamp-1">{event.location}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Users className="h-4 w-4" />
                  <span>
                    {event.ticketsSold}/{event.totalTickets} tickets sold
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-2 border-t">
                <span className="font-semibold text-[#00453e]">
                  {event.revenue}
                </span>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-red-600 hover:text-red-700 bg-transparent"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-gray-900">156</div>
            <p className="text-sm text-gray-600">Total Events</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">89</div>
            <p className="text-sm text-gray-600">Active Events</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-yellow-600">12</div>
            <p className="text-sm text-gray-600">Pending Approval</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-gray-600">55</div>
            <p className="text-sm text-gray-600">Draft Events</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
