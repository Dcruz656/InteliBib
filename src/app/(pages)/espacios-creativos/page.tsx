
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, Clock } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function MakerspacesPage() {
  const image = PlaceHolderImages.find((img) => img.id === "35");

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
              Makerspaces
            </h1>
            <p className="mt-4 max-w-3xl text-lg text-gray-200">
              Espacios creativos para dar vida a tus ideas.
            </p>
          </div>
        </div>
      )}

      <Card className="text-center">
        <CardHeader>
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
            <Clock className="h-8 w-8" />
          </div>
          <CardTitle className="font-headline text-3xl font-bold">
            ¡Próximamente!
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground">
          <p>
            Estamos trabajando para traer a la UACJ los Makerspaces, espacios
            de colaboración abiertos a estudiantes, docentes e investigadores
            donde podrán crear, inventar y aprender.
          </p>
          <p className="font-semibold">
            Equipados con impresoras 3D, cortadoras láser, herramientas de
            electrónica y más, los Makerspaces serán el lugar ideal para
            materializar tus proyectos académicos y personales.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
