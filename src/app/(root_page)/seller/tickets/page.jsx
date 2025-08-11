import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  MapPin,
  Clock,
  Ticket,
  Download,
  Share2,
  QrCode,
} from "lucide-react";
import Link from "next/link";

export default function UserTicketsPage() {
  const tickets = [
    {
      id: 1,
      eventTitle: "Premier League Final",
      eventDate: "2024-05-15",
      eventTime: "15:00",
      venue: "Wembley Stadium, London",
      ticketType: "VIP Premium",
      seatInfo: "Section A, Row 5, Seat 12-13",
      quantity: 2,
      totalPrice: "$300.00",
      purchaseDate: "2024-01-10",
      status: "confirmed",
      qrCode: "QR123456789",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 2,
      eventTitle: "Cricket World Cup Semi-Final",
      eventDate: "2024-06-20",
      eventTime: "14:30",
      venue: "Lord's Cricket Ground, London",
      ticketType: "Standard",
      seatInfo: "Section C, Row 15, Seat 8-11",
      quantity: 4,
      totalPrice: "$180.00",
      purchaseDate: "2024-01-08",
      status: "confirmed",
      qrCode: "QR987654321",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 3,
      eventTitle: "Tennis Championship Finals",
      eventDate: "2024-07-10",
      eventTime: "13:00",
      venue: "All England Club, Wimbledon",
      ticketType: "Premium",
      seatInfo: "Section B, Row 8, Seat 5-6",
      quantity: 2,
      totalPrice: "$200.00",
      purchaseDate: "2024-01-05",
      status: "pending",
      qrCode: "QR456789123",
      image: "/placeholder.svg?height=200&width=300",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "confirmed":
        return "bg-green-500";
      case "pending":
        return "bg-yellow-500";
      case "cancelled":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-gray-900">8</div>
            <p className="text-sm text-gray-600">Total Tickets</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">6</div>
            <p className="text-sm text-gray-600">Confirmed</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-yellow-600">2</div>
            <p className="text-sm text-gray-600">Pending</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-[#00453e]">$680</div>
            <p className="text-sm text-gray-600">Total Spent</p>
          </CardContent>
        </Card>
      </div>

      {/* Tickets List */}
      <div className="space-y-6">
        {tickets.map((ticket) => (
          <Card key={ticket.id} className="overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Event Image */}
              <div className="lg:col-span-1">
                <div className="aspect-video lg:aspect-square bg-gray-200">
                  <img
                    src={ticket.image || "/placeholder.svg"}
                    alt={ticket.eventTitle}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Ticket Details */}
              <div className="lg:col-span-2 p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {ticket.eventTitle}
                    </h3>
                    <Badge className={getStatusColor(ticket.status)}>
                      {ticket.status}
                    </Badge>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-[#00453e]">
                      {ticket.totalPrice}
                    </div>
                    <div className="text-sm text-gray-500">
                      {ticket.quantity} tickets
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="h-4 w-4" />
                    <span>
                      {ticket.eventDate} at {ticket.eventTime}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="h-4 w-4" />
                    <span>{ticket.venue}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Ticket className="h-4 w-4" />
                    <span>{ticket.ticketType}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock className="h-4 w-4" />
                    <span>Purchased {ticket.purchaseDate}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-gray-600">
                    <strong>Seat Information:</strong> {ticket.seatInfo}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Link href={`/user/tickets/${ticket.id}`}>
                    <Button className="bg-[#00453e] hover:bg-[#003530]">
                      View Ticket
                    </Button>
                  </Link>
                  <Button variant="outline" className="bg-transparent">
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                  <Button variant="outline" className="bg-transparent">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                  {ticket.status === "confirmed" && (
                    <Button variant="outline" className="bg-transparent">
                      Transfer
                    </Button>
                  )}
                </div>
              </div>

              {/* QR Code */}
              <div className="lg:col-span-1 p-6 border-l">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gray-200 mx-auto mb-3 flex items-center justify-center rounded">
                    <QrCode className="h-12 w-12 text-gray-400" />
                  </div>
                  <p className="text-sm text-gray-600 mb-2">QR Code</p>
                  <p className="text-xs text-gray-500">{ticket.qrCode}</p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="mt-2 bg-transparent"
                  >
                    Show QR
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Empty State (if no tickets) */}
      {tickets.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <Ticket className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No tickets yet
            </h3>
            <p className="text-gray-600 mb-4">
              Start exploring events and book your first ticket!
            </p>
            <Link href="/events">
              <Button className="bg-[#00453e] hover:bg-[#003530]">
                Browse Events
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
