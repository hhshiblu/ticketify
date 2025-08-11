import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Package, CreditCard, Eye } from "lucide-react";

export default function UserOrdersPage() {
  const orders = [
    {
      id: "ORD-2024-001234",
      date: "2024-01-10",
      total: "$300.00",
      status: "completed",
      items: [
        {
          name: "Premier League Final - VIP Premium",
          quantity: 2,
          price: "$150.00",
        },
      ],
    },
    {
      id: "ORD-2024-001235",
      date: "2024-01-08",
      total: "$180.00",
      status: "completed",
      items: [
        { name: "Cricket World Cup - Standard", quantity: 4, price: "$45.00" },
      ],
    },
    {
      id: "ORD-2024-001236",
      date: "2024-01-05",
      total: "$200.00",
      status: "processing",
      items: [
        {
          name: "Tennis Championship - Premium",
          quantity: 2,
          price: "$100.00",
        },
      ],
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-500";
      case "processing":
        return "bg-yellow-500";
      case "cancelled":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Order History</h2>
        <p className="text-gray-600">View and track all your ticket orders</p>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {orders.map((order) => (
          <Card key={order.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">Order {order.id}</CardTitle>
                  <CardDescription className="flex items-center gap-4 mt-1">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {order.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Package className="h-4 w-4" />
                      {order.items.length} item(s)
                    </span>
                  </CardDescription>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-[#00453e]">
                    {order.total}
                  </div>
                  <Badge className={getStatusColor(order.status)}>
                    {order.status}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {order.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center py-2 border-b last:border-b-0"
                  >
                    <div>
                      <p className="font-medium text-gray-900">{item.name}</p>
                      <p className="text-sm text-gray-600">
                        Quantity: {item.quantity}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{item.price} each</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between items-center mt-4 pt-4 border-t">
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-transparent"
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-transparent"
                  >
                    <CreditCard className="h-4 w-4 mr-2" />
                    Invoice
                  </Button>
                </div>
                <div className="text-sm text-gray-600">
                  Total:{" "}
                  <span className="font-bold text-gray-900">{order.total}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
