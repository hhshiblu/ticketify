"use client";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { dummyEvents, promoCodes } from "@/lib/dummy-data";
import { toast } from "sonner";

// Dummy payment methods
const paymentMethods = [
  { id: "bkash", name: "bKash", logo: "/bkash-logo.png" },
  { id: "stripe", name: "Stripe", logo: "/stripe-logo.png" },
  { id: "paypal", name: "PayPal", logo: "/paypal-logo.png" },
];

export default function CheckoutPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  //   const { toast } = useToast();

  const eventSlug = searchParams.get("eventSlug");
  const ticketId = searchParams.get("ticketId");

  const [event, setEvent] = useState(null);
  const [ticket, setTicket] = useState(null);
  const [promoCode, setPromoCode] = useState("");
  const [discountAmount, setDiscountAmount] = useState(0);
  const [finalPrice, setFinalPrice] = useState(0);
  const [loading, setLoading] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("bkash"); // Default to bKash

  useEffect(() => {
    if (eventSlug && ticketId) {
      const foundEvent = dummyEvents.find((e) => e.slug === eventSlug);
      if (foundEvent) {
        setEvent(foundEvent);
        const foundTicket = foundEvent.tickets.find((t) => t.id === ticketId);
        if (foundTicket) {
          setTicket(foundTicket);
          setFinalPrice(foundTicket.price);
        } else {
          toast({
            title: "Error",
            description: "Ticket not found. Please select a valid ticket.",
            variant: "destructive",
          });
          router.push("/");
        }
      } else {
        toast({
          title: "Error",
          description: "Event not found. Please select a valid event.",
          variant: "destructive",
        });
        router.push("/");
      }
    } else {
      toast({
        title: "Error",
        description:
          "Invalid checkout link. Please go back and select an event.",
        variant: "destructive",
      });
      router.push("/");
    }
  }, [eventSlug, ticketId, router, toast]);

  const applyPromoCode = () => {
    if (!ticket) return;

    const code = promoCode.toUpperCase();
    const promo = promoCodes[code];

    if (promo) {
      let calculatedDiscount = 0;
      if (promo.type === "percentage") {
        calculatedDiscount = ticket.price * promo.discount;
      } else if (promo.type === "flat") {
        calculatedDiscount = promo.discount;
      }

      const newPrice = Math.max(0, ticket.price - calculatedDiscount);
      setDiscountAmount(calculatedDiscount);
      setFinalPrice(newPrice);
      toast({
        title: "Promo Code Applied!",
        description: `Discount: ৳${calculatedDiscount.toFixed(2)}`,
      });
    } else {
      setDiscountAmount(0);
      setFinalPrice(ticket.price);
      toast({
        title: "Invalid Promo Code",
        description:
          "The promo code you entered is not valid. Please try again.",
        variant: "destructive",
      });
    }
    setPromoCode(""); // Reset the promo code input field
  };

  const handlePayment = async () => {
    if (!event || !ticket) return;

    setLoading(true);
    // Simulate payment based on selected method
    await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate network delay

    const paymentResponse = {
      success: true,
      message: `Payment successful via ${selectedPaymentMethod}!`,
      transactionId: `${selectedPaymentMethod.toUpperCase()}` + Date.now(),
      amountPaid: finalPrice,
      ticketDetails: {
        eventSlug: event.slug,
        eventName: event.name,
        ticketType: ticket.type,
        ticketPrice: ticket.price,
        finalPrice: finalPrice,
        purchaseDate: new Date().toISOString(),
      },
    };

    console.log(`${selectedPaymentMethod} Payment Response:`, paymentResponse);

    if (paymentResponse.success) {
      toast({
        title: "Payment Successful!",
        description: `Transaction ID: ${paymentResponse.transactionId}`,
      });
      // Redirect to dashboard or confirmation page
      router.push(
        `/dashboard?purchaseSuccess=true&eventSlug=${event.slug}&ticketId=${ticket.id}`
      );
    } else {
      toast({
        title: "Payment Failed",
        description: `There was an issue with your ${selectedPaymentMethod} payment. Please try again.`,
        variant: "destructive",
      });
    }
    setLoading(false);
  };

  if (!event || !ticket) {
    return (
      <div className="">
        <div className="container mx-auto py-12 text-center">
          <h2 className="text-4xl font-bold text-destructive">
            Loading Event Details...
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Please wait or go back to home.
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
        <h2 className="text-3xl font-bold mb-8 text-center">Checkout</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-2xl">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="flex items-center gap-4">
                <Image
                  src={"/placeholder.avif"}
                  alt={event.name}
                  width={100}
                  height={100}
                  className="rounded-md object-cover"
                />
                <div>
                  <h3 className="font-semibold text-lg">{event.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {event.date} | {event.location}
                  </p>
                  <p className="text-md font-medium">{ticket.type} Ticket</p>
                </div>
                <div className="ml-auto text-lg font-bold">৳{ticket.price}</div>
              </div>
              <div className="border-t pt-4 mt-4">
                <div className="flex justify-between items-center mb-2">
                  <Label htmlFor="promo-code">Promo Code</Label>
                  <div className="flex gap-2">
                    <Input
                      id="promo-code"
                      placeholder="Enter code"
                      className="w-40"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                    />
                    <Button onClick={applyPromoCode} variant="outline">
                      Apply
                    </Button>
                  </div>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Discount</span>
                    <span>- ৳{discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between items-center text-xl font-bold mt-4">
                  <span>Total</span>
                  <span>৳{finalPrice.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                onClick={handlePayment}
                className="w-full bg-[#00453e]"
                disabled={loading}
              >
                {loading
                  ? "Processing Payment..."
                  : `Confirm Payment with ${selectedPaymentMethod}`}
              </Button>
            </CardFooter>
          </Card>

          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Select Payment Method</CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={selectedPaymentMethod}
                onValueChange={setSelectedPaymentMethod}
                className="grid gap-4"
              >
                {paymentMethods.map((method) => (
                  <Label
                    key={method.id}
                    htmlFor={method.id}
                    className="flex items-center gap-4 p-4 border rounded-md cursor-pointer has-[:checked]:border-primary has-[:checked]:bg-primary/5"
                  >
                    <RadioGroupItem
                      value={method.id}
                      id={method.id}
                      className="sr-only"
                    />
                    <Image
                      src={method.logo || "/placeholder.avif"}
                      alt={method.name}
                      width={40}
                      height={40}
                    />
                    <span className="font-medium">{method.name}</span>
                  </Label>
                ))}
              </RadioGroup>
              <p className="text-sm text-muted-foreground mt-4">
                By clicking "Confirm Payment", you agree to our terms and
                conditions.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
