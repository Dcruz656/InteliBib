
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Separator } from "@/components/ui/separator";
import { TEAM_MEMBERS } from "@/lib/constants";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

const objectives = [
  { text: "Garantizar el acceso equitativo a recursos informacionales de alta calidad, tanto físicos como digitales." },
  { text: "Desarrollar competencias informacionales, digitales y de investigación en la comunidad universitaria." },
  { text: "Fomentar un entorno inclusivo y colaborativo que impulse la creación de conocimiento." },
  { text: "Integrar tecnologías emergentes, como la inteligencia artificial, para personalizar y mejorar la experiencia del usuario." },
  { text: "Preservar y difundir la producción científica y cultural de la universidad." },
  { text: "Optimizar continuamente los servicios y espacios para responder a las necesidades cambiantes de nuestros usuarios." },
];


export default function AboutPage() {
  const image = PlaceHolderImages.find((img) => img.id === "6");
  return (
    <div className="container mx-auto max-w-7xl py-12 px-4 sm:px-6 lg:px-8">
      <div className="space-y-12">
        <div className="text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
            Bibliotecas de la UACJ
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Un sistema estratégico de apoyo académico, científico y cultural para
            la comunidad universitaria.
          </p>
        </div>

        {image && (
          <div className="relative h-96 w-full overflow-hidden rounded-lg shadow-xl">
            <Image
              src={image.imageUrl}
              alt={image.description}
              fill
              className="object-cover"
              data-ai-hint={image.imageHint}
            />
          </div>
        )}

        <div className="mx-auto max-w-4xl space-y-6 text-center">
          <h2 className="font-headline text-3xl font-bold">Introducción</h2>
          <p className="text-muted-foreground">
            Las bibliotecas de la Universidad Autónoma de Ciudad Juárez (UACJ)
            constituyen un sistema estratégico de apoyo académico, científico y
            cultural para la comunidad universitaria. Distribuidas en los
            distintos institutos y campus de la universidad, estas bibliotecas
            ofrecen espacios especializados, colecciones actualizadas y
            servicios orientados al aprendizaje, la docencia y la investigación.
          </p>
          <p className="text-muted-foreground">
            El Sistema de Bibliotecas de la UACJ se caracteriza por su
            compromiso con la innovación, la inclusión y la mejora continua. A
            través de una infraestructura física y digital robusta, proporciona
            acceso a recursos bibliográficos, impresos y electrónicos,
            herramientas tecnológicas, asesoría especializada y programas de
            formación en competencias informacionales, digitales y de
            inteligencia artificial.
          </p>
        </div>

        <Separator />

        <div className="space-y-8">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold">Misión y Visión</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                <CardHeader>
                  <CardTitle>Misión</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Democratizar el acceso al conocimiento, impulsando el éxito académico y la investigación a través de servicios innovadores, colecciones pertinentes y espacios inclusivos. Fomentamos el pensamiento crítico, la alfabetización digital y la creatividad, consolidándonos como un centro dinámico de colaboración y aprendizaje para toda la comunidad universitaria.
                  </p>
                </CardContent>
              </Card>
              <Card className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                <CardHeader>
                  <CardTitle>Visión</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Ser un ecosistema de conocimiento inteligente y adaptativo, referente a nivel nacional por su excelencia, innovación y compromiso con el usuario. Aspiramos a ser un socio estratégico en la generación de saberes, un espacio sin barreras donde la tecnología y el humanismo convergen para potenciar el desarrollo integral de cada miembro de la UACJ.
                  </p>
                </CardContent>
              </Card>
          </div>
        </div>

        <Separator />
        
        <div className="space-y-8">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold">Nuestros Objetivos</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {objectives.map((objective, index) => (
              <Card key={index} className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                <CardHeader className="items-center text-center">
                  <CheckCircle className="h-10 w-10 text-primary" />
                </CardHeader>
                <CardContent>
                  <p className="text-center text-muted-foreground">{objective.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>


        <Separator />

        <div className="space-y-8">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold">
              Nuestro Equipo
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Conoce a las personas que hacen posible el funcionamiento de
              nuestras bibliotecas.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {TEAM_MEMBERS.map((member) => {
              const memberImage = PlaceHolderImages.find(
                (img) => img.id === member.imageId
              );
              return (
                <Card
                  key={member.name}
                  className="overflow-hidden text-center transition-transform duration-300 hover:scale-105 hover:shadow-xl"
                >
                  <CardContent className="p-0">
                    {memberImage && (
                      <div className="relative h-56 w-full">
                        <Image
                          src={memberImage.imageUrl}
                          alt={`Fotografía de ${member.name}`}
                          fill
                          className="object-cover"
                          data-ai-hint={memberImage.imageHint}
                        />
                      </div>
                    )}
                    <div className="p-6">
                      <h3 className="text-xl font-semibold">{member.name}</h3>
                      <p className="text-md font-medium text-primary">
                        {member.role}
                      </p>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {member.bio}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
