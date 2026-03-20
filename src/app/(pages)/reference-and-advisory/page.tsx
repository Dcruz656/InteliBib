
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Mail, Phone, Calendar, User, Building } from "lucide-react";
import { ADVISORS_DATA } from "@/lib/advisors";
import { Separator } from "@/components/ui/separator";
import { AppointmentForm } from "@/components/appointment-form";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { LiveAdvisors } from "@/components/live-advisors";

export default function ReferenceAndAdvisoryPage() {
  const image = PlaceHolderImages.find((img) => img.id === "7");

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
              Referencia y Asesoría
            </h1>
            <p className="mt-4 max-w-3xl text-lg text-gray-200">
              Expertos al servicio de tu conocimiento. Resuelve tus dudas al instante.
            </p>
          </div>
        </div>
      )}

      <div className="space-y-12">
        <Card className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
          <CardHeader>
            <CardTitle>Sobre el Servicio</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              El servicio de referencia y asesoría te conecta con bibliotecarios
              especializados que pueden asistirte en una amplia gama de
              necesidades académicas. Ya sea que estés comenzando una nueva línea
              de investigación, necesites ayuda para encontrar literatura
              relevante, o quieras aprender a utilizar bases de datos
              especializadas, nuestro equipo está listo para apoyarte.
            </p>
            <p>
              Ofrecemos atención personalizada para resolver dudas, orientación
              en el uso del catálogo y recursos digitales, y apoyo en la
              realización de búsquedas de información especializadas para tus
              trabajos, tesis y proyectos de investigación.
            </p>
          </CardContent>
        </Card>
        
        <Separator />

        <LiveAdvisors />
        
        <Separator />

        <div>
            <h2 className="mb-8 text-center font-headline text-3xl font-bold">
                Nuestro Equipo de Asesores
            </h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {ADVISORS_DATA.map((advisor) => {
                const advisorImage = PlaceHolderImages.find(
                (img) => img.id === advisor.imageId
                );
                return (
                <Card
                    key={advisor.name}
                    className="flex flex-col text-center transition-transform duration-300 hover:scale-105 hover:shadow-xl"
                >
                    <CardHeader className="items-center">
                    {advisorImage && (
                        <div className="relative h-24 w-24 mb-4">
                        <Image
                            src={advisorImage.imageUrl}
                            alt={`Foto de ${advisor.name}`}
                            fill
                            className="rounded-full object-cover"
                            data-ai-hint={advisorImage.imageHint}
                        />
                        </div>
                    )}
                    <CardTitle className="flex items-center gap-2">
                        <span>{advisor.name}</span>
                    </CardTitle>
                    <CardDescription className="flex items-center gap-2 pt-2">
                        <Building className="h-4 w-4" />
                        <span>{advisor.library}</span>
                    </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow space-y-3">
                    <div className="flex items-start gap-3 justify-center">
                        <Mail className="h-4 w-4 text-muted-foreground mt-1" />
                        <a
                        href={`mailto:${advisor.email}`}
                        className="hover:underline"
                        >
                        {advisor.email}
                        </a>
                    </div>
                    <div className="flex items-start gap-3 justify-center">
                        <Phone className="h-4 w-4 text-muted-foreground mt-1" />
                        <span>{advisor.phone}</span>
                    </div>
                    <AppointmentForm advisorName={advisor.name} />
                    </CardContent>
                </Card>
            )})}
            </div>
        </div>
      </div>
    </div>
  );
}
