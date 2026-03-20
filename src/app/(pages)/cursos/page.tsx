
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { INNOVATION_SERVICES } from "@/lib/constants";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info, Video, Target, User, Laptop } from "lucide-react";
import { CourseRequestForm } from "@/components/course-request-form";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CoursesPage() {
  const workshopsService = INNOVATION_SERVICES.find(
    (service) => service.id === "tech-workshops"
  );
  const image = PlaceHolderImages.find((img) => img.id === "17");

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
              {workshopsService?.title}
            </h1>
            <p className="mt-4 max-w-3xl text-lg text-gray-200">
              Cursos y talleres temáticos para fortalecer tus habilidades
              informacionales.
            </p>
          </div>
        </div>
      )}

      <Alert className="mb-8">
        <Info className="h-4 w-4" />
        <AlertTitle>Proceso de Inscripción</AlertTitle>
        <AlertDescription>
          Para la inscripción a estos cursos y talleres, el docente deberá
          solicitarlo contestando el formulario que se encuentra en la página.
          Se agendará el día y horario que este lo solicite. Estos cursos
          tienen una duración de 2 horas aproximadamente.
        </AlertDescription>
      </Alert>

      <div className="space-y-8">
        {workshopsService?.courses?.map((course) => (
          <Card key={course.id} className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
            <CardHeader>
              <CardTitle>{course.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                {course.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-12 transition-transform duration-300 hover:scale-105 hover:shadow-xl">
        <CardHeader>
            <CardTitle>Solicitar un Curso o Taller</CardTitle>
            <CardDescription>Completa el formulario para agendar una sesión para tu grupo.</CardDescription>
        </CardHeader>
        <CardContent>
            <CourseRequestForm />
        </CardContent>
      </Card>
    </div>
  );
}
