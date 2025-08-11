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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Filter,
  Download,
  Eye,
  RefreshCw,
  DollarSign,
  CreditCard,
  TrendingUp,
  AlertCircle,
} from "lucide-react";

export default function AdminPayments() {
  const paymentStats = [
    {
      title: "Total Revenue",
      value: "$2,847,650",
      change: "+12.5%",
      icon: DollarSign,
    },
    {
      title: "Transactions Today",
      value: "1,247",
      change: "+8.2%",
      icon: CreditCard,
    },
    {
      title: "Success Rate",
      value: "98.7%",
      change: "+0.3%",
      icon: TrendingUp,
    },
    {
      title: "Pending Refunds",
      value: "23",
      change: "-15%",
      icon: AlertCircle,
    },
  ];

  const transactions = [
    {
      id: "TXN-2024-001234",
      customer: "John Smith",
      event: "Premier League Final",
      amount: "$300.00",
      method: "Credit Card",
      status: "completed",
      date: "2024-01-15 14:30",
      fees: "$15.00",
    },
    {
      id: "TXN-2024-001235",
      customer: "Sarah Johnson",
      event: "Cricket World Cup",
      amount: "$180.00",
      method: "PayPal",
      status: "completed",
      date: "2024-01-15 13:45",
      fees: "$9.00",
    },
    {
      id: "TXN-2024-001236",
      customer: "Mike Wilson",
      event: "Tennis Championship",
      amount: "$150.00",
      method: "Apple Pay",
      status: "pending",
      date: "2024-01-15 12:20",
      fees: "$7.50",
    },
    {
      id: "TXN-2024-001237",
      customer: "Emily Davis",
      event: "Football Match",
      amount: "$75.00",
      method: "Credit Card",
      status: "failed",
      date: "2024-01-15 11:15",
      fees: "$0.00",
    },
    {
      id: "TXN-2024-001238",
      customer: "David Brown",
      event: "Basketball Game",
      amount: "$120.00",
      method: "Bank Transfer",
      status: "refunded",
      date: "2024-01-15 10:30",
      fees: "-$6.00",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-500";
      case "pending":
        return "bg-yellow-500";
      case "failed":
        return "bg-red-500";
      case "refunded":
        return "bg-blue-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Payment Management
          </h1>
          <p className="text-gray-600 mt-1">
            Monitor transactions, refunds, and payment analytics
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="bg-transparent">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button className="bg-[#00453e] hover:bg-[#003530]">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Payment Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {paymentStats.map((stat) => (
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
                <TrendingUp className="h-3 w-3 text-green-500" />
                <span className="text-green-500">{stat.change}</span>
                <span className="text-gray-500">from last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input placeholder="Search transactions..." className="pl-10" />
            </div>
            <Select>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Payment Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
                <SelectItem value="refunded">Refunded</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Payment Method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Methods</SelectItem>
                <SelectItem value="card">Credit Card</SelectItem>
                <SelectItem value="paypal">PayPal</SelectItem>
                <SelectItem value="apple-pay">Apple Pay</SelectItem>
                <SelectItem value="bank">Bank Transfer</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="bg-transparent">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Transactions Table */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>
            Latest payment transactions across all events
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <div className="space-y-4 min-w-[800px]">
              {transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-medium text-gray-900 truncate">
                          {transaction.id}
                        </h3>
                        <p className="text-sm text-gray-500 truncate">
                          {transaction.customer}
                        </p>
                      </div>
                      <Badge className={getStatusColor(transaction.status)}>
                        {transaction.status}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="min-w-0">
                        <span className="text-gray-500">Event:</span>
                        <span className="ml-1 font-medium truncate block">
                          {transaction.event}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Method:</span>
                        <span className="ml-1 font-medium">
                          {transaction.method}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Amount:</span>
                        <span className="ml-1 font-medium text-[#00453e]">
                          {transaction.amount}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Fees:</span>
                        <span className="ml-1 font-medium">
                          {transaction.fees}
                        </span>
                      </div>
                    </div>
                    <div className="mt-2 text-xs text-gray-500">
                      {transaction.date}
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4 flex-shrink-0">
                    <Button
                      size="sm"
                      variant="outline"
                      className="bg-transparent"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    {transaction.status === "completed" && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="bg-transparent"
                      >
                        Refund
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Methods Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Payment Methods Distribution</CardTitle>
            <CardDescription>Breakdown of payment methods used</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { method: "Credit Card", percentage: 65, amount: "$1,851,972" },
                { method: "PayPal", percentage: 20, amount: "$569,530" },
                { method: "Apple Pay", percentage: 10, amount: "$284,765" },
                { method: "Bank Transfer", percentage: 5, amount: "$142,383" },
              ].map((item) => (
                <div key={item.method} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>{item.method}</span>
                    <span className="font-medium">{item.amount}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-[#00453e] h-2 rounded-full"
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-500">
                    {item.percentage}% of total
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Refund Requests</CardTitle>
            <CardDescription>
              Recent refund requests requiring attention
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  id: "REF-001",
                  customer: "Alice Cooper",
                  amount: "$150.00",
                  reason: "Event cancelled",
                  status: "pending",
                },
                {
                  id: "REF-002",
                  customer: "Bob Johnson",
                  amount: "$75.00",
                  reason: "Duplicate purchase",
                  status: "approved",
                },
                {
                  id: "REF-003",
                  customer: "Carol Smith",
                  amount: "$200.00",
                  reason: "Unable to attend",
                  status: "pending",
                },
              ].map((refund) => (
                <div
                  key={refund.id}
                  className="flex items-center justify-between p-3 border rounded-lg"
                >
                  <div>
                    <p className="font-medium text-gray-900">{refund.id}</p>
                    <p className="text-sm text-gray-500">{refund.customer}</p>
                    <p className="text-xs text-gray-400">{refund.reason}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-[#00453e]">
                      {refund.amount}
                    </p>
                    <Badge
                      className={
                        refund.status === "pending"
                          ? "bg-yellow-500"
                          : "bg-green-500"
                      }
                    >
                      {refund.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
