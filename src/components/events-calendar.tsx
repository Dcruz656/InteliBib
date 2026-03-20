
"use client";

import { useState, useEffect } from "react";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { EVENTS_DATA } from "@/lib/constants";
import { format } from "date-fns";
import { PartyPopper } from "lucide-react";
import { es } from "date-fns/locale";

export function EventsCalendar() {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    setDate(new Date());
  }, []);


  const selectedDayEvents = date
    ? EVENTS_DATA.filter(
        (event) => format(event.date, "yyyy-MM-dd") === format(date, "yyyy-MM-dd")
      )
    : [];

  return (
    <section className="container mx-auto py-2">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
          Eventos y Talleres
        </h2>
        <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
          Mantente al día con nuestros últimos eventos y sesiones de formación.
        </p>
      </div>
      <div className="mt-12">
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
            <Card className="flex items-center justify-center p-4">
            {isClient ? (
                <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md"
                locale={es}
                modifiers={{
                    event: EVENTS_DATA.map((event) => event.date),
                }}
                modifiersStyles={{
                    event: {
                    color: "hsl(var(--accent-foreground))",
                    backgroundColor: "hsl(var(--accent))",
                    },
                }}
                />
            ) : (
                <div className="p-3 w-[256px] h-[288px]" />
            )}
            </Card>
            <Card>
            <CardHeader>
                <CardTitle>
                Eventos para{" "}
                {date
                    ? format(date, "d 'de' MMMM 'de' yyyy", { locale: es })
                    : "..."}
                </CardTitle>
                <CardDescription>Selecciona un día para ver los eventos.</CardDescription>
            </CardHeader>
            <CardContent>
                {selectedDayEvents.length > 0 ? (
                <ul className="space-y-4">
                    {selectedDayEvents.map((event, index) => (
                    <li
                        key={index}
                        className="flex items-center justify-between gap-4"
                    >
                        <div className="flex items-center gap-2">
                        <PartyPopper className="h-5 w-5 text-accent" />
                        <span className="font-medium">{event.title}</span>
                        </div>
                        <Button variant="outline" size="sm">
                        RSVP
                        </Button>
                    </li>
                    ))}
                </ul>
                ) : (
                <p className="text-sm text-muted-foreground">
                    No hay eventos programados para este día.
                </p>
                )}
            </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );
}
