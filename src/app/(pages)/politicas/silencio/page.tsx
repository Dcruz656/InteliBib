
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Check, ChevronLeft, Headphones, PhoneOff, UserMinus, VolumeX } from "lucide-react";

const detailedGuidelines = [
    {
        title: "Zonas de Silencio Absoluto",
        icon: VolumeX,
        points: [
            "Estas áreas están designadas para el estudio individual y la concentración profunda.",
            "No se permite ninguna conversación, ni siquiera en susurros.",
            "Todos los dispositivos electrónicos deben estar en modo silencio.",
            "Cualquier ruido, como el tecleo fuerte o el movimiento de sillas, debe minimizarse."
        ]
    },
    {
        title: "Zonas de Estudio Colaborativo",
        icon: UserMinus,
        points: [
            "Permitido el trabajo en grupo y las discusiones académicas en voz baja.",
            "El tono de voz debe ser moderado para no molestar a otros grupos.",
            "Las llamadas telefónicas o videoconferencias deben realizarse fuera de estas áreas.",
            "Sea considerado con el espacio y el tiempo de los demás."
        ]
    },
    {
        title: "Uso de Teléfonos Móviles",
        icon: PhoneOff,
        points: [
            "Los teléfonos móviles deben permanecer en modo silencio o vibración en toda la biblioteca.",
            "Las conversaciones telefónicas están prohibidas en todas las áreas de estudio.",
            "Si necesita atender una llamada, por favor, salga de la biblioteca o diríjase a una zona de vestíbulo designada."
        ]
    },
    {
        title: "Uso de Audífonos y Contenido Multimedia",
        icon: Headphones,
        points: [
            "Es obligatorio el uso de audífonos para escuchar música, ver videos o cualquier otro contenido multimedia.",
            "El volumen debe ser personal y no audible para las personas a su alrededor.",
            "Asegúrese de que el sonido de sus audífonos no se filtre y moleste a otros usuarios."
        ]
    }
];

export default function SilencePolicyPage() {
    const image = PlaceHolderImages.find((img) => img.id === "10"); // Re-using study room image

    return (
        <div className="container mx-auto max-w-5xl py-12 px-4 sm:px-6 lg:px-8">
             {image && (
                <div className="relative mb-12 h-64 w-full overflow-hidden rounded-lg shadow-lg">
                    <Image
                        src={image.imageUrl}
                        alt={image.description}
                        fill
                        className="object-cover"
                        data-ai-hint={image.imageHint}
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 p-4 text-center">
                        <h1 className="font-headline text-4xl font-bold tracking-tight text-white sm:text-5xl">
                            Lineamientos de Silencio y Ambiente de Estudio
                        </h1>
                        <p className="mt-4 max-w-3xl text-lg text-gray-200">
                            Fomentando un entorno propicio para la concentración y el aprendizaje.
                        </p>
                    </div>
                </div>
            )}

            <div className="space-y-8">
                {detailedGuidelines.map((guideline, index) => {
                    const Icon = guideline.icon;
                    return (
                        <Card key={index} className="transition-shadow duration-300 hover:shadow-xl">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-3">
                                    <Icon className="h-6 w-6 text-primary" />
                                    <span>{guideline.title}</span>
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-3">
                                    {guideline.points.map((point, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <Check className="mt-1 h-5 w-5 flex-shrink-0 text-green-600" />
                                            <span className="text-muted-foreground">{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    )
                })}
            </div>

            <div className="mt-12 text-center">
                <Button asChild>
                    <Link href="/politicas">
                        <ChevronLeft className="mr-2 h-4 w-4" />
                        Volver a Políticas y Lineamientos
                    </Link>
                </Button>
            </div>
        </div>
    );
}
