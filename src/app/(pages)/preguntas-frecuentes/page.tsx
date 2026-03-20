
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FAQ_DATA } from "@/lib/constants";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function FaqPage() {
  const image = PlaceHolderImages.find((img) => img.id === "18");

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
              Preguntas Frecuentes
            </h1>
            <p className="mt-4 max-w-3xl text-lg text-gray-200">
              Encuentra respuestas a preguntas comunes sobre nuestros servicios
              bibliotecarios.
            </p>
          </div>
        </div>
      )}

      <div className="space-y-6">
        {FAQ_DATA.map((faq, index) => (
          <Card
            key={index}
            className="transition-transform duration-300 hover:scale-105 hover:shadow-xl"
          >
            <CardHeader>
              <CardTitle className="text-xl">{faq.question}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{faq.answer}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
