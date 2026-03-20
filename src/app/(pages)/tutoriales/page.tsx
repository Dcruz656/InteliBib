
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { INNOVATION_SERVICES, THEMATIC_GUIDES } from "@/lib/constants";
import { Video, Target, User, Laptop, BookHeart } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Fragment } from "react";

export default function TutorialsPage() {
  const image = PlaceHolderImages.find((img) => img.id === "17");
  const workshopsService = INNOVATION_SERVICES.find(
    (service) => service.id === "tech-workshops"
  );

  const groupedTutorials = workshopsService?.pastCourses?.reduce((acc, course) => {
    const category = course.category || "General";
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(course);
    return acc;
  }, {} as Record<string, typeof workshopsService.pastCourses>);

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
              Guías y Tutoriales
            </h1>
            <p className="mt-4 max-w-3xl text-lg text-gray-200">
              Aprende a tu propio ritmo con nuestras guías temáticas y grabaciones de
              talleres pasados.
            </p>
          </div>
        </div>
      )}

      <section className="mb-16">
        <div className="mb-8 text-center">
            <h2 className="font-headline text-3xl font-bold">Guías Temáticas</h2>
            <p className="mt-2 text-muted-foreground">Guías extensas y detalladas sobre diversos temas de investigación y uso de recursos.</p>
        </div>
        {THEMATIC_GUIDES && THEMATIC_GUIDES.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {THEMATIC_GUIDES.map((guide) => {
              const Icon = guide.icon;
              return (
                <Card key={guide.id} className="flex flex-col transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                    <CardHeader>
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                            <Icon className="h-8 w-8" />
                        </div>
                        <CardTitle className="text-center">{guide.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <p className="text-muted-foreground text-center">{guide.description}</p>
                    </CardContent>
                    <CardFooter>
                        <Button asChild className="w-full">
                            <Link href={guide.href}>Ver Guía</Link>
                        </Button>
                    </CardFooter>
                </Card>
              )
            })}
          </div>
        ) : (
          <div className="text-center p-8 border-2 border-dashed rounded-lg">
              <BookHeart className="mx-auto h-12 w-12 text-muted-foreground" />
              <p className="mt-4 text-muted-foreground">Actualmente no hay guías temáticas disponibles. ¡Vuelve pronto!</p>
          </div>
        )}
      </section>

      <Separator className="my-16" />

      {groupedTutorials && Object.keys(groupedTutorials).length > 0 ? (
        <section>
          <div className="mb-8 text-center">
            <h2 className="font-headline text-3xl font-bold">Tutoriales en Video</h2>
            <p className="mt-2 text-muted-foreground">Grabaciones de nuestros talleres para que aprendas a tu propio ritmo.</p>
          </div>
          {Object.entries(groupedTutorials).map(([category, courses]) => (
            <Fragment key={category}>
                <h3 className="text-2xl font-semibold mt-12 mb-6">{category}</h3>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {courses.map((course) => (
                  <Card
                    key={course.id}
                    className="flex flex-col transition-transform duration-300 hover:scale-105 hover:shadow-xl"
                  >
                    <CardHeader>
                      <CardTitle>{course.title}</CardTitle>
                      <CardDescription>{course.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow space-y-4">
                      <div className="flex items-start gap-3">
                        <Target className="mt-1 h-5 w-5 flex-shrink-0 text-muted-foreground" />
                        <div>
                          <h4 className="font-semibold">Objetivo:</h4>
                          <p className="text-sm text-muted-foreground">
                            {course.objective}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Laptop className="mt-1 h-5 w-5 flex-shrink-0 text-muted-foreground" />
                        <div>
                          <h4 className="font-semibold">Modalidad:</h4>
                          <p className="text-sm text-muted-foreground">
                            {course.modality}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <User className="mt-1 h-5 w-5 flex-shrink-0 text-muted-foreground" />
                        <div>
                          <h4 className="font-semibold">Expositor:</h4>
                          <p className="text-sm text-muted-foreground">
                            {course.speaker}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button asChild>
                        <Link
                          href={course.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Video className="mr-2 h-4 w-4" />
                          Ver Video
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </Fragment>
          ))}
        </section>
      ) : (
        <div className="text-center">
            <p className="text-muted-foreground">No hay tutoriales disponibles en este momento. Vuelve a consultar pronto.</p>
        </div>
      )}
    </div>
  );
}
