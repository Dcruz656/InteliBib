
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Mail, Phone, MapPin, Building, User, Map } from "lucide-react";
import { LIBRARY_BRANCHES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function ContactPage() {
  return (
    <div className="container mx-auto max-w-7xl py-12 px-4 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          Nuestras Bibliotecas
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Encuentra la información de contacto y ubicación de todas nuestras
          bibliotecas.
        </p>
      </div>

      <div className="space-y-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {LIBRARY_BRANCHES.map((branch) => {
            const responsibleImage = PlaceHolderImages.find(
              (img) => img.id === branch.imageId
            );
            return (
              <Card
                key={branch.name}
                className="flex flex-col transition-transform duration-300 hover:scale-105 hover:shadow-xl"
              >
                <CardHeader className="items-center text-center">
                  {responsibleImage && (
                    <div className="relative h-24 w-24 mb-4">
                      <Image
                        src={responsibleImage.imageUrl}
                        alt={`Foto de ${branch.head}`}
                        fill
                        className="rounded-full object-cover"
                        data-ai-hint={responsibleImage.imageHint}
                      />
                    </div>
                  )}
                  <CardTitle className="flex items-start gap-3">
                    <Building className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <span>{branch.name}</span>
                  </CardTitle>
                  {branch.head && (
                    <CardDescription className="flex items-center gap-2 pt-1">
                      <User className="h-4 w-4" />
                      <span>Responsable: {branch.head}</span>
                    </CardDescription>
                  )}
                </CardHeader>
                <CardContent className="flex-grow space-y-3">
                  <p className="text-sm text-muted-foreground">
                    {branch.description}
                  </p>
                  <div className="flex items-start gap-3 pt-2">
                    <Mail className="h-4 w-4 text-muted-foreground mt-1" />
                    <a
                      href={`mailto:${branch.email}`}
                      className="hover:underline"
                    >
                      {branch.email}
                    </a>
                  </div>
                  {branch.phone && (
                    <div className="flex items-start gap-3">
                      <Phone className="h-4 w-4 text-muted-foreground mt-1" />
                      <span>{branch.phone}</span>
                    </div>
                  )}
                  {branch.circulation && (
                    <p className="text-sm text-muted-foreground pl-7">
                      <strong>Circulación:</strong> {branch.circulation}
                    </p>
                  )}
                  {branch.reference && (
                    <p className="text-sm text-muted-foreground pl-7">
                      <strong>Referencia:</strong> {branch.reference}
                    </p>
                  )}
                  {branch.periodicals && (
                    <p className="text-sm text-muted-foreground pl-7">
                      <strong>Pub. Periódicas:</strong> {branch.periodicals}
                    </p>
                  )}
                  <div className="flex items-start gap-3 pt-2">
                    <MapPin className="h-4 w-4 text-muted-foreground mt-1" />
                    <span>{branch.address}</span>
                  </div>
                  <Button asChild variant="outline" size="sm" className="mt-4">
                    <Link
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        branch.address
                      )}`}
                      target="_blank"
                    >
                      <Map className="mr-2 h-4 w-4" />
                      Ver en Google Maps
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
