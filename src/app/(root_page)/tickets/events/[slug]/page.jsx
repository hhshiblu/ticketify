import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { CheckCircle } from "lucide-react";
import Link from "next/link";
import { dummyEvents } from "@/lib/dummy-data";
// Import dummy data

export default function EventDetailsPage({ params }) {
  const event = dummyEvents.find((e) => e.slug === params.slug);

  if (!event) {
    return (
      <div>
        <div className="container mx-auto py-12 text-center">
          <h2 className="text-4xl font-bold text-destructive">
            Event Not Found
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            The event you are looking for does not exist.
          </p>
          <Button asChild className="mt-6">
            <a href="/">Go to Home</a>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="">
      <div className="container mx-auto py-8 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Image
              src={"/placeholder.avif"}
              alt={event.name}
              width={800}
              height={450}
              className="w-full h-auto rounded-lg object-cover mb-6"
            />
            <h2 className="text-4xl font-bold mb-2">{event.name}</h2>
            <p className="text-lg text-muted-foreground mb-4">
              {event.date} | {event.time} | {event.location}
            </p>
            <Badge variant="secondary" className="mb-6">
              {event.category}
            </Badge>
            <p className="text-gray-800 leading-relaxed">{event.description}</p>
          </div>

          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold mb-4">Ticket Options</h3>
            <div className="grid gap-4">
              {event.tickets.map((ticket) => (
                <Card key={ticket.id} className="border-2 border-primary/20">
                  <CardHeader>
                    <CardTitle className="text-xl">{ticket.type}</CardTitle>
                    <CardDescription className="text-2xl font-bold text-primary">
                      ৳{ticket.price}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-gray-700">
                      {ticket.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-sm text-muted-foreground">
                      Available: {ticket.quantity} tickets
                    </p>
                    <Button asChild className="w-full mt-6">
                      <Link
                        href={`/tickets/checkout?eventSlug=${event.slug}&ticketId=${ticket.id}`}
                      >
                        Buy {ticket.type} Ticket
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
