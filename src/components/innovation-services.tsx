
"use client";
import {
  Archive,
  Database,
  BookCopy,
  Presentation,
  Search,
  Globe,
  type LucideProps,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { INNOVATION_SERVICES } from "@/lib/constants";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const ICONS: { [key: string]: React.FC<LucideProps> } = {
  Archive,
  Database,
  BookCopy,
  Presentation,
  Search,
  Globe,
};

const CardComponent = ({ service }: { service: (typeof INNOVATION_SERVICES)[0] }) => {
  const Icon = ICONS[service.icon];
  const image = PlaceHolderImages.find((img) => img.id === service.image.id);

  return (
    <Card className="flex h-full flex-col overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl">
      <CardHeader className="flex flex-row items-center gap-4 pb-2">
        {Icon && <Icon className="h-8 w-8 text-primary" />}
        <CardTitle className="font-headline text-xl">
          {service.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-grow flex-col">
        {image && (
          <div className="relative mb-4 h-40 w-full">
            <Image
              src={image.imageUrl}
              alt={image.description}
              fill
              className="rounded-md object-cover"
              data-ai-hint={image.imageHint}
            />
          </div>
        )}
        <p className="text-muted-foreground">
          {service.description}
        </p>
      </CardContent>
    </Card>
  );
};


export function InnovationServices() {
  return (
    <section className="w-full py-6 mx-auto">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
            Innovación en la Biblioteca
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
            Descubra nuestros servicios de vanguardia diseñados para apoyar la
            investigación y el aprendizaje modernos.
          </p>
        </div>
        <Carousel
          className="w-full mt-12"
          opts={{
            align: "start",
            loop: true,
          }}
        >
          <CarouselContent>
            {INNOVATION_SERVICES.map((service) => {
              const isLink = service.id === "tech-workshops" || service.id === "specialized-consultation";
              const href = service.id === "tech-workshops" ? "/cursos" : "/servicios";

              return (
                <CarouselItem
                  key={service.id}
                  className="md:basis-1/2 lg:basis-1/3"
                >
                  <div className="p-1 h-full">
                  {isLink ? (
                      <Link href={href} className="h-full flex">
                        <CardComponent service={service} />
                      </Link>
                  ) : (
                    <div className="h-full flex">
                      <CardComponent service={service} />
                    </div>
                  )}
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
