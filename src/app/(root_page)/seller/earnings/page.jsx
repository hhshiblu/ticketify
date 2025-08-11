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
  DollarSign,
  TrendingUp,
  Calendar,
  Download,
  CreditCard,
  Clock,
  CheckCircle,
} from "lucide-react";

export default function SellerEarnings() {
  const earningsStats = [
    {
      title: "Total Earnings",
      value: "$12,450.89",
      change: "+18.2%",
      icon: DollarSign,
    },
    {
      title: "This Month",
      value: "$2,847.50",
      change: "+12.5%",
      icon: Calendar,
    },
    {
      title: "Pending Payout",
      value: "$1,234.56",
      change: "Available",
      icon: Clock,
    },
    {
      title: "Commission Rate",
      value: "15%",
      change: "Platform fee",
      icon: CreditCard,
    },
  ];

  const payoutHistory = [
    {
      id: 1,
      date: "2024-01-15",
      amount: "$2,450.89",
      status: "completed",
      method: "Bank Transfer",
      reference: "PAY-001234",
    },
    {
      id: 2,
      date: "2024-01-01",
      amount: "$1,847.50",
      status: "completed",
      method: "Bank Transfer",
      reference: "PAY-001233",
    },
    {
      id: 3,
      date: "2023-12-15",
      amount: "$3,234.56",
      status: "completed",
      method: "Bank Transfer",
      reference: "PAY-001232",
    },
    {
      id: 4,
      date: "2023-12-01",
      amount: "$1,567.89",
      status: "pending",
      method: "Bank Transfer",
      reference: "PAY-001231",
    },
  ];

  const recentEarnings = [
    {
      event: "Premier League Final",
      date: "2024-01-10",
      tickets: 25,
      gross: "$1,250.00",
      commission: "$187.50",
      net: "$1,062.50",
    },
    {
      event: "Cricket World Cup",
      date: "2024-01-09",
      tickets: 18,
      gross: "$890.00",
      commission: "$133.50",
      net: "$756.50",
    },
    {
      event: "Tennis Championship",
      date: "2024-01-08",
      tickets: 12,
      gross: "$672.00",
      commission: "$100.80",
      net: "$571.20",
    },
    {
      event: "Basketball Finals",
      date: "2024-01-07",
      tickets: 8,
      gross: "$348.00",
      commission: "$52.20",
      net: "$295.80",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Earnings</h1>
          <p className="text-gray-600 mt-1">
            Track your revenue and payout history
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button className="bg-[#00453e] hover:bg-[#003530]">
            Request Payout
          </Button>
        </div>
      </div>

      {/* Earnings Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {earningsStats.map((stat) => (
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
                {stat.change.includes("+") ? (
                  <TrendingUp className="h-3 w-3 text-green-500" />
                ) : null}
                <span
                  className={
                    stat.change.includes("+")
                      ? "text-green-500"
                      : "text-gray-500"
                  }
                >
                  {stat.change}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Earnings Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Earnings Overview</CardTitle>
          <CardDescription>
            Monthly earnings trend over the last 6 months
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
            <div className="text-center">
              <DollarSign className="h-12 w-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-500">Earnings Chart</p>
              <p className="text-sm text-gray-400">
                Chart visualization would go here
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Earnings */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Earnings</CardTitle>
          <CardDescription>Latest earnings from your events</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentEarnings.map((earning, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{earning.event}</h3>
                  <p className="text-sm text-gray-500">
                    {earning.date} • {earning.tickets} tickets sold
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-4 text-right text-sm">
                  <div>
                    <p className="text-gray-500">Gross</p>
                    <p className="font-medium">{earning.gross}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Commission</p>
                    <p className="font-medium text-red-600">
                      -{earning.commission}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Net</p>
                    <p className="font-medium text-[#00453e]">{earning.net}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Payout History */}
      <Card>
        <CardHeader>
          <CardTitle>Payout History</CardTitle>
          <CardDescription>Your payment history and status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {payoutHistory.map((payout) => (
              <div
                key={payout.id}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100">
                    {payout.status === "completed" ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : (
                      <Clock className="h-5 w-5 text-yellow-500" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{payout.amount}</p>
                    <p className="text-sm text-gray-500">
                      {payout.date} • {payout.method} • {payout.reference}
                    </p>
                  </div>
                </div>
                <Badge
                  variant={
                    payout.status === "completed" ? "default" : "secondary"
                  }
                  className={
                    payout.status === "completed"
                      ? "bg-green-500"
                      : "bg-yellow-500"
                  }
                >
                  {payout.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Payout Information */}
      <Card>
        <CardHeader>
          <CardTitle>Payout Information</CardTitle>
          <CardDescription>
            Important details about your payouts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">
                Payout Schedule
              </h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Payouts are processed bi-weekly</li>
                <li>• Minimum payout amount: $50</li>
                <li>• Processing time: 3-5 business days</li>
                <li>• Next payout date: January 30, 2024</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">
                Commission Structure
              </h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Platform commission: 15%</li>
                <li>• Payment processing: 2.9% + $0.30</li>
                <li>• No setup or monthly fees</li>
                <li>• Volume discounts available</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
