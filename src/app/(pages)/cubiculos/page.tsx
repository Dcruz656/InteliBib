
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Users, Book, Clock, AlertTriangle } from "lucide-react";
import { StudyRoomForm } from "@/components/study-room-form";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function StudyRoomsPage() {
  const image = PlaceHolderImages.find((img) => img.id === "10");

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
              Préstamo de Cubículos de Estudio
            </h1>
            <p className="mt-4 max-w-3xl text-lg text-gray-200">
              Encuentra y reserva un espacio privado para tus sesiones de
              estudio o trabajo en grupo.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
        <div className="space-y-8 lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle>Sobre el Servicio</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                Las bibliotecas de la UACJ ofrecen cubículos de estudio para
                fomentar el trabajo colaborativo y la concentración. Estos
                espacios están equipados para que los estudiantes puedan
                desarrollar sus actividades académicas de manera cómoda y
                eficiente.
              </p>
              <p>
                El servicio está disponible para todos los alumnos, docentes e
                investigadores con credencial vigente.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <AlertTriangle className="h-6 w-6 text-primary" />
                Políticas de Uso
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-4 rounded-lg border p-4">
                <Users className="mt-1 h-5 w-5 flex-shrink-0 text-muted-foreground" />
                <div>
                  <h4 className="font-semibold">Requisitos del Grupo:</h4>
                  <p className="text-sm text-muted-foreground">
                    Se requiere un mínimo de 3 personas y un máximo de 8 para
                    poder solicitar un cubículo.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-lg border p-4">
                <Clock className="mt-1 h-5 w-5 flex-shrink-0 text-muted-foreground" />
                <div>
                  <h4 className="font-semibold">Duración del Préstamo:</h4>
                  <p className="text-sm text-muted-foreground">
                    El préstamo es por un máximo de 2 horas. Se puede renovar
                    por 2 horas adicionales si no hay otras solicitudes en
                    espera.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-lg border p-4">
                <Book className="mt-1 h-5 w-5 flex-shrink-0 text-muted-foreground" />
                <div>
                  <h4 className="font-semibold">Credenciales:</h4>
                  <p className="text-sm text-muted-foreground">
                    Para el préstamo, se retendrá la credencial de la UACJ de
                    la persona que realiza la solicitud.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Buscar y Reservar un Cubículo</CardTitle>
              <CardDescription>
                Encuentra un cubículo disponible y resérvalo en línea.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <StudyRoomForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
