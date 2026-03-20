
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { EVENTS_DATA } from '@/lib/constants';
import { Calendar, Clock, MapPin, Loader } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

export default function EventsPage() {
  const image = PlaceHolderImages.find((img) => img.id === '36');
  const [upcomingEvents, setUpcomingEvents] = useState<typeof EVENTS_DATA>([]);
  const [pastEvents, setPastEvents] = useState<typeof EVENTS_DATA>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const now = new Date();
    const upcoming = EVENTS_DATA.filter((event) => event.date >= now).sort(
      (a, b) => a.date.getTime() - b.date.getTime()
    );
    const past = EVENTS_DATA.filter((event) => event.date < now).sort(
      (a, b) => b.date.getTime() - a.date.getTime()
    );
    setUpcomingEvents(upcoming);
    setPastEvents(past);
    setIsLoading(false);
  }, []);

  const featuredEvents = upcomingEvents.filter((event) => event.isFeatured);

  const formatDate = (date: Date) => {
    return format(date, "d 'de' MMMM 'de' yyyy", { locale: es });
  };

  const formatTime = (date: Date) => {
    return format(date, 'p', { locale: es });
  };

  return (
    <div className="container mx-auto max-w-7xl py-12 px-4 sm:px-6 lg:px-8">
      {image && (
        <div className="relative mb-12 h-64 w-full overflow-hidden rounded-lg shadow-lg">
          <Image
            src={image.imageUrl}
            alt={image.description}
            fill
            className="object-cover"
            data-ai-hint={image.imageHint}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 p-4 text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Eventos y Talleres
            </h1>
            <p className="mt-4 max-w-3xl text-lg text-gray-200">
              Participa, aprende y conecta con nuestra comunidad.
            </p>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="flex justify-center items-center h-96">
          <Loader className="h-16 w-16 animate-spin" />
        </div>
      ) : (
        <>
          {featuredEvents.length > 0 && (
            <>
              <section className="mb-16">
                <h2 className="mb-8 text-center font-headline text-3xl font-bold">
                  Eventos Destacados
                </h2>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  {featuredEvents.map((event) => {
                    const eventImage = PlaceHolderImages.find(
                      (img) => img.id === event.imageId
                    );
                    return (
                      <Card
                        key={event.id}
                        className="flex flex-col overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl"
                      >
                        {eventImage && (
                          <div className="relative h-56 w-full">
                            <Image
                              src={eventImage.imageUrl}
                              alt={event.title}
                              fill
                              className="object-cover"
                              data-ai-hint={eventImage.imageHint}
                            />
                          </div>
                        )}
                        <CardHeader>
                          <CardTitle>{event.title}</CardTitle>
                          <CardDescription className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2">
                            <span className="flex items-center gap-2">
                              <Calendar className="h-4 w-4" />
                              {formatDate(event.date)}
                            </span>
                            <span className="flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              {formatTime(event.date)}
                            </span>
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow">
                          <p className="text-muted-foreground">
                            {event.description}
                          </p>
                        </CardContent>
                        <CardFooter className="flex-col items-start gap-4">
                           <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <MapPin className="h-4 w-4" />
                              <span>{event.location}</span>
                            </div>
                          <Button>Registrarse</Button>
                        </CardFooter>
                      </Card>
                    );
                  })}
                </div>
              </section>
              <Separator className="my-16" />
            </>
          )}

          {upcomingEvents.length > 0 && (
            <section className="mb-16">
              <h2 className="mb-8 text-center font-headline text-3xl font-bold">
                Próximos Eventos
              </h2>
              <div className="space-y-6">
                {upcomingEvents.map((event) => (
                  <Card
                    key={event.id}
                    className="grid grid-cols-1 items-start gap-6 p-6 transition-transform duration-300 hover:scale-[1.02] hover:shadow-xl md:grid-cols-4"
                  >
                    <div className="flex flex-col items-center justify-center text-center md:col-span-1">
                      <div className="text-4xl font-bold text-primary">
                        {format(event.date, 'd')}
                      </div>
                      <div className="text-lg font-medium">
                        {format(event.date, 'MMM', { locale: es })}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {format(event.date, 'yyyy', { locale: es })}
                      </div>
                    </div>
                    <div className="md:col-span-3">
                      <CardHeader className="p-0">
                        <CardTitle className="text-xl">{event.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3 p-0 pt-3">
                        <p className="text-muted-foreground">
                          {event.description}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                          <span className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            {formatTime(event.date)}
                          </span>
                          <span className="flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            {event.location}
                          </span>
                        </div>
                      </CardContent>
                      <CardFooter className="p-0 pt-4">
                        <Button variant="secondary">Más Información</Button>
                      </CardFooter>
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          )}
          
          {pastEvents.length > 0 && (
            <>
            <Separator className="my-16" />
            <section>
              <h2 className="mb-8 text-center font-headline text-3xl font-bold">
                Eventos Pasados
              </h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {pastEvents.map((event) => (
                  <Card key={event.id} className="transition-shadow duration-300 hover:shadow-xl">
                    <CardHeader>
                      <CardTitle className="text-lg">{event.title}</CardTitle>
                      <CardDescription>
                        {formatDate(event.date)}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                       <p className="text-sm text-muted-foreground line-clamp-3">
                            {event.description}
                        </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
            </>
          )}
        </>
      )}
    </div>
  );
}
