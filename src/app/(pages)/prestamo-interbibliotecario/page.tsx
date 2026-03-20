
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Users,
  BookOpen,
  Send,
  DollarSign,
  Clock,
  Mail,
} from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";

export default function InterlibraryLoanPage() {
  const imageHeader = PlaceHolderImages.find((img) => img.id === "9");
  const imageForm = PlaceHolderImages.find((img) => img.id === "9");

  return (
    <div className="container mx-auto max-w-7xl py-12 px-4 sm:px-6 lg:px-8">
      {imageHeader && (
          <div className="relative mb-12 h-64 w-full overflow-hidden rounded-lg shadow-lg">
            <Image
              src={imageHeader.imageUrl}
              alt={imageHeader.description}
              fill
              className="object-cover"
              data-ai-hint={imageHeader.imageHint}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 p-4 text-center">
               <h1 className="font-headline text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Préstamo Interbibliotecario
              </h1>
              <p className="mt-4 max-w-3xl text-lg text-gray-200">
                Accede a materiales de otras bibliotecas para complementar tu
                investigación.
              </p>
            </div>
          </div>
        )}

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
        <div className="space-y-8 lg:col-span-3">
          <Card className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
            <CardHeader>
              <CardTitle>¿Qué es el Préstamo Interbibliotecario?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                Es un servicio que permite a la comunidad UACJ (estudiantes,
                docentes e investigadores) solicitar libros y artículos que no
                se encuentran disponibles en nuestro acervo, pero sí en otras
                bibliotecas con las que tenemos convenio a nivel nacional e
                internacional.
              </p>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Users className="h-6 w-6 text-primary" />
                  ¿Quién puede solicitar?
                </CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                <ul className="list-disc space-y-2 pl-5">
                  <li>Alumnos de licenciatura y posgrado</li>
                  <li>Docentes e investigadores</li>
                  <li>Personal administrativo</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <BookOpen className="h-6 w-6 text-primary" />
                  ¿Qué se puede solicitar?
                </CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                <ul className="list-disc space-y-2 pl-5">
                  <li>Libros impresos</li>
                  <li>Capítulos de libros (copia digital)</li>
                  <li>Artículos de revistas (copia digital)</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <DollarSign className="h-6 w-6 text-primary" />
                Costos y Tiempos de Entrega
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-4 rounded-lg border p-4">
                <Clock className="mt-1 h-5 w-5 flex-shrink-0 text-muted-foreground" />
                <div>
                  <h4 className="font-semibold">Libros Físicos:</h4>
                  <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                    <li>
                      <strong>Zona fronteriza:</strong> $25.00 M.N. (entrega
                      estimada de 3-5 días hábiles).
                    </li>
                    <li>
                      <strong>Interior del país:</strong> $175.00 M.N. (entrega
                      estimada de 7-15 días hábiles).
                    </li>
                    <li>
                      <strong>Campus NCG y Cuauhtémoc:</strong> Sin costo.
                    </li>
                  </ul>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-lg border p-4">
                <Send className="mt-1 h-5 w-5 flex-shrink-0 text-muted-foreground" />
                <div>
                  <h4 className="font-semibold">Artículos Digitales:</h4>
                  <p className="text-sm text-muted-foreground">
                    Generalmente no tienen costo y se entregan vía correo
                    electrónico en un plazo de 24 a 72 horas hábiles.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
           <Card className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
            <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Mail className="h-6 w-6 text-primary" />
                  Contacto
                </CardTitle>
              </CardHeader>
            <CardContent className="text-muted-foreground">
                <p>Para dudas o seguimiento de tus solicitudes, contacta a:</p>
                <p className="font-semibold mt-2">Lic. Ana Laura García</p>
                <a href="mailto:prestamo.inter@uacj.mx" className="text-sm text-primary hover:underline">prestamo.inter@uacj.mx</a>
                <p className="text-sm">+52 (656) 688-2100 ext. 3678</p>
            </CardContent>
           </Card>

        </div>

        <div className="lg:col-span-2">
          <Card className="sticky top-24 transition-transform duration-300 hover:scale-105 hover:shadow-xl">
            <CardHeader>
              <CardTitle>Formulario de Solicitud</CardTitle>
              <CardDescription>
                Actualmente estamos realizando mantenimiento en el formulario de solicitud. Por favor, envía tu solicitud por correo electrónico.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {imageForm && (
                <div className="relative mb-6 h-48 w-full overflow-hidden rounded-lg">
                  <Image
                    src={imageForm.imageUrl}
                    alt={imageForm.description}
                    fill
                    className="object-cover"
                    data-ai-hint={imageForm.imageHint}
                  />
                </div>
              )}
                <Button asChild className="w-full">
                    <a href="mailto:prestamo.inter@uacj.mx">Enviar Solicitud por Correo</a>
                </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
