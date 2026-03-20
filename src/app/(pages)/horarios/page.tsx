
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Clock, Calendar, Building, Map } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { LIBRARY_BRANCHES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function HoursPage() {
  return (
    <div className="container mx-auto max-w-7xl py-12 px-4 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          Horarios de la Biblioteca
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Encuentra los horarios de atención actuales para todas nuestras
          sucursales de bibliotecas.
        </p>
      </div>

      <div className="space-y-6">
        {LIBRARY_BRANCHES.map((lib, index) => (
          <Card key={lib.name}>
            <CardHeader>
              <CardTitle className="flex items-start gap-3">
                <Building className="mt-1 h-6 w-6 flex-shrink-0 text-primary" />
                <span>{lib.name}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3 text-muted-foreground">
                <Clock className="h-5 w-5" />
                <span>{lib.hours}</span>
              </div>
              <Button asChild variant="outline" size="sm" className="mt-4">
                <Link
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    lib.address
                  )}`}
                  target="_blank"
                >
                  <Map className="mr-2 h-4 w-4" />
                  Ver en Google Maps
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-8 text-center text-sm text-muted-foreground">
        <p>
          Los horarios están sujetos a cambios durante días festivos, períodos
          de exámenes e inter-sesiones.
        </p>
        <p>
          Por favor, consulte con frecuencia para obtener la información más
          actualizada.
        </p>
      </div>
    </div>
  );
}
