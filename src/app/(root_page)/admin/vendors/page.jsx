import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  Ban,
  CheckCircle,
  Mail,
  Phone,
  Calendar,
} from "lucide-react";

export default function AdminVendors() {
  const vendors = [
    {
      id: 1,
      name: "Sports Events Ltd",
      email: "contact@sportsevents.com",
      phone: "+1 234 567 8900",
      joinDate: "2023-01-15",
      totalEvents: 25,
      activeEvents: 8,
      totalRevenue: "$125,000",
      status: "active",
      avatar: "/placeholder.svg?height=40&width=40",
      rating: 4.8,
    },
    {
      id: 2,
      name: "Cricket Pro",
      email: "info@cricketpro.com",
      phone: "+1 234 567 8901",
      joinDate: "2023-03-20",
      totalEvents: 18,
      activeEvents: 5,
      totalRevenue: "$89,500",
      status: "active",
      avatar: "/placeholder.svg?height=40&width=40",
      rating: 4.6,
    },
    {
      id: 3,
      name: "Tennis Masters",
      email: "hello@tennismasters.com",
      phone: "+1 234 567 8902",
      joinDate: "2023-05-10",
      totalEvents: 12,
      activeEvents: 3,
      totalRevenue: "$67,200",
      status: "pending",
      avatar: "/placeholder.svg?height=40&width=40",
      rating: 4.4,
    },
    {
      id: 4,
      name: "Hoops Events",
      email: "team@hoopsevents.com",
      phone: "+1 234 567 8903",
      joinDate: "2023-07-05",
      totalEvents: 8,
      activeEvents: 2,
      totalRevenue: "$34,800",
      status: "suspended",
      avatar: "/placeholder.svg?height=40&width=40",
      rating: 3.9,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Vendors Management
          </h1>
          <p className="text-gray-600 mt-1">
            Manage all vendors and their permissions
          </p>
        </div>
        <Button className="bg-[#00453e] hover:bg-[#003530]">
          <Plus className="h-4 w-4 mr-2" />
          Add Vendor
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input placeholder="Search vendors..." className="pl-10" />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Vendors List */}
      <div className="space-y-4">
        {vendors.map((vendor) => (
          <Card key={vendor.id}>
            <CardContent className="pt-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-center space-x-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage
                      src={vendor.avatar || "/placeholder.svg"}
                      alt={vendor.name}
                    />
                    <AvatarFallback>
                      {vendor.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900">
                      {vendor.name}
                    </h3>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Mail className="h-4 w-4" />
                        <span>{vendor.email}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Phone className="h-4 w-4" />
                        <span>{vendor.phone}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>Joined {vendor.joinDate}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Badge
                    variant={
                      vendor.status === "active"
                        ? "default"
                        : vendor.status === "pending"
                        ? "secondary"
                        : "destructive"
                    }
                    className={vendor.status === "active" ? "bg-[#00453e]" : ""}
                  >
                    {vendor.status}
                  </Badge>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <Edit className="h-4 w-4" />
                    </Button>
                    {vendor.status === "active" ? (
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-red-600 hover:text-red-700 bg-transparent"
                      >
                        <Ban className="h-4 w-4" />
                      </Button>
                    ) : vendor.status === "pending" ? (
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-green-600 hover:text-green-700 bg-transparent"
                      >
                        <CheckCircle className="h-4 w-4" />
                      </Button>
                    ) : null}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 pt-4 border-t">
                <div>
                  <div className="text-lg font-semibold text-gray-900">
                    {vendor.totalEvents}
                  </div>
                  <div className="text-sm text-gray-600">Total Events</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-green-600">
                    {vendor.activeEvents}
                  </div>
                  <div className="text-sm text-gray-600">Active Events</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-[#00453e]">
                    {vendor.totalRevenue}
                  </div>
                  <div className="text-sm text-gray-600">Total Revenue</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-yellow-600">
                    {vendor.rating}/5
                  </div>
                  <div className="text-sm text-gray-600">Rating</div>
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
            <div className="text-2xl font-bold text-gray-900">127</div>
            <p className="text-sm text-gray-600">Total Vendors</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">89</div>
            <p className="text-sm text-gray-600">Active Vendors</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-yellow-600">15</div>
            <p className="text-sm text-gray-600">Pending Approval</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-red-600">23</div>
            <p className="text-sm text-gray-600">Suspended</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
