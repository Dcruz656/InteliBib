
"use client";

import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Wand2,
  Bot,
  Search,
  Book,
  ExternalLink,
  Presentation,
  BarChart,
  Camera,
  Paintbrush,
  PenTool,
  Code,
} from "lucide-react";

const featuredResources = [
  {
    title: "ChatGPT",
    description: "Un versátil asistente conversacional para una amplia gama de tareas.",
    icon: Bot,
    href: "https://chat.openai.com/",
    imageId: "14",
  },
  {
    title: "Google Gemini",
    description: "La familia de modelos multimodales de Google para tareas creativas y de conocimiento.",
    icon: Wand2,
    href: "https://gemini.google.com/",
    imageId: "16",
  },
  {
    title: "Perplexity AI",
    description: "Un motor de búsqueda conversacional que proporciona respuestas directas con citas.",
    icon: Search,
    href: "https://www.perplexity.ai/",
    imageId: "15",
  },
  {
    title: "Grammarly",
    description: "Asistente de escritura para mejorar la gramática, el estilo y la claridad.",
    icon: PenTool,
    href: "https://www.grammarly.com/",
    imageId: "14"
  },
  {
    title: "Consensus",
    description: "Un motor de búsqueda que utiliza IA para encontrar resultados de investigaciones científicas.",
    icon: Book,
    href: "https://consensus.app/",
    imageId: "15"
  },
  {
    title: "Midjourney",
    description: "Un laboratorio de investigación independiente que produce un programa de inteligencia artificial que crea imágenes a partir de descripciones textuales.",
    icon: Paintbrush,
    href: "https://www.midjourney.com/",
    imageId: "16"
  }
].sort((a, b) => a.title.localeCompare(b.title));

const resourceCategories = [
    {
        category: "Asistentes de Búsqueda de Investigación",
        icon: Search,
        description: "Herramientas diseñadas para encontrar y sintetizar información académica y científica.",
        items: [
            {
                title: "Consensus",
                description: "Un motor de búsqueda que utiliza IA para extraer y resumir hallazgos directamente de la investigación científica.",
                href: "https://consensus.app/",
            },
            {
                title: "Elicit",
                description: "Un asistente de investigación que ayuda a automatizar flujos de trabajo de investigación, como la revisión de literatura.",
                href: "https://elicit.org/",
            },
            {
                title: "Perplexity AI",
                description: "Un motor de búsqueda conversacional que proporciona respuestas directas con fuentes citadas, ideal para obtener resúmenes rápidos sobre temas.",
                href: "https://www.perplexity.ai/",
            },
            {
                title: "Scite",
                description: "Permite ver cómo se ha citado una publicación de investigación, proporcionando contexto y clasificando si la evidencia es de apoyo o de contraste.",
                href: "https://scite.ai/",
            },
        ],
    },
    {
        category: "Asistentes de Escritura y Edición",
        icon: PenTool,
        description: "Mejora la calidad, claridad y estilo de tu escritura académica y profesional.",
        items: [
            {
                title: "Grammarly",
                description: "Un asistente de escritura que revisa la gramática, la puntuación, el estilo y el tono en tiempo real.",
                href: "https://www.grammarly.com/",
            },
            {
                title: "QuillBot",
                description: "Ofrece herramientas de parafraseo, resumen y revisión gramatical para mejorar la redacción.",
                href: "https://quillbot.com/",
            },
            {
                title: "Wordtune",
                description: "Una herramienta de IA que ayuda a reformular tus oraciones para que sean más claras, convincentes y auténticas.",
                href: "https://www.wordtune.com/",
            },
        ],
    },
    {
        category: "Generación de Contenido Multimedia",
        icon: Camera,
        description: "Crea imágenes, videos y presentaciones a partir de descripciones de texto.",
        items: [
            {
                title: "Canva",
                description: "Suite de diseño que integra herramientas de IA para generar imágenes, presentaciones y otros medios visuales.",
                href: "https://www.canva.com/ai-image-generator/",
            },
            {
                title: "Midjourney",
                description: "Un generador de imágenes de alta calidad a partir de prompts de texto, accesible a través de Discord.",
                href: "https://www.midjourney.com/",
            },
            {
                title: "Runway",
                description: "Una suite de herramientas de IA para edición de video, generación de video a partir de texto y otras tareas creativas.",
                href: "https://runwayml.com/",
            },
            {
                title: "Suno AI",
                description: "Genera música y canciones originales a partir de simples prompts de texto, incluyendo voces e instrumentación.",
                href: "https://suno.com/",
            },
        ],
    },
    {
        category: "Herramientas de Productividad y Programación",
        icon: Code,
        description: "Automatiza tareas, organiza información y obtén ayuda para escribir código.",
        items: [
            {
                title: "ChatGPT",
                description: "Un asistente conversacional versátil que puede ayudar con la lluvia de ideas, la redacción de correos electrónicos, la depuración de código y más.",
                href: "https://chat.openai.com/",
            },
            {
                title: "GitHub Copilot",
                description: "Un programador de pares de IA que sugiere líneas de código y funciones completas directamente en tu editor.",
                href: "https://github.com/features/copilot",
            },
            {
                title: "Notion AI",
                description: "Integra la IA directamente en tus documentos, notas y wikis para resumir, generar ideas y organizar información.",
                href: "https://www.notion.so/product/ai",
            },
        ],
    },
    {
        category: "Análisis de Datos y Visualización",
        icon: BarChart,
        description: "Herramientas para procesar, analizar y visualizar conjuntos de datos complejos.",
        items: [
            {
                title: "Julius AI",
                description: "Analiza datos en hojas de cálculo, crea visualizaciones y realiza análisis estadísticos a través de una interfaz de chat.",
                href: "https://julius.ai/",
            },
            {
                title: "Tableau",
                description: "Plataforma de visualización de datos que integra IA para ayudar a descubrir patrones e insights en los datos.",
                href: "https://www.tableau.com/",
            },
        ],
    },
].sort((a, b) => a.category.localeCompare(b.category));

export default function AiResourcesPage() {
  const image = PlaceHolderImages.find((img) => img.id === "13");
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );
  const [api, setApi] = React.useState<CarouselApi>();

  React.useEffect(() => {
    if (!api) {
      return;
    }
    api.on("select", () => {
      // Do something on select.
    });
  }, [api]);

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
              Recursos de Inteligencia Artificial
            </h1>
            <p className="mt-4 max-w-3xl text-lg text-gray-200">
              Descubre y aprovecha las herramientas de IA más innovadoras para
              potenciar tu investigación, escritura y productividad.
            </p>
          </div>
        </div>
      )}

      <section className="mb-16">
        <h2 className="mb-8 text-center font-headline text-3xl font-bold">
          Recursos Destacados
        </h2>
        <Carousel
          setApi={setApi}
          plugins={[plugin.current]}
          className="w-full"
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
          opts={{
            align: "start",
            loop: true,
          }}
        >
          <CarouselContent>
            {featuredResources.map((resource, index) => {
              const Icon = resource.icon;
              return (
                <CarouselItem
                  key={index}
                  className="md:basis-1/2 lg:basis-1/3"
                >
                  <div className="h-full p-1">
                    <Card className="flex h-full flex-col justify-center text-center transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                      <CardContent className="flex flex-grow flex-col justify-between p-6">
                        <div className="mb-4">
                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <Icon className="h-8 w-8" />
                            </div>
                            <h3 className="text-xl font-semibold">{resource.title}</h3>
                        </div>
                        <p className="mb-4 flex-grow text-sm text-muted-foreground">
                          {resource.description}
                        </p>
                        <Button asChild>
                          <Link href={resource.href} target="_blank">
                            Visitar <ExternalLink className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </section>

      <Accordion type="single" collapsible className="w-full space-y-4">
        {resourceCategories.map((category, index) => {
          const CategoryIcon = category.icon;
          return (
            <AccordionItem
              value={`item-${index}`}
              key={category.category}
              className="border-b-0"
            >
              <AccordionTrigger className="flex flex-col items-start gap-3 rounded-lg bg-secondary p-4 text-left text-xl font-semibold no-underline hover:bg-accent md:flex-row md:items-center">
                <CategoryIcon className="h-7 w-7 flex-shrink-0 text-primary" />
                <div className="flex-grow">
                  {category.category}
                  <p className="text-sm font-normal text-muted-foreground">
                    {category.description}
                  </p>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-4">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {category.items
                    .sort((a, b) => a.title.localeCompare(b.title))
                    .map((item) => (
                      <Card key={item.title} className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                        <CardHeader>
                          <CardTitle className="text-xl">
                            {item.title}
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="mb-4 text-muted-foreground">
                            {item.description}
                          </p>
                          <Button asChild variant="secondary" size="sm">
                            <Link href={item.href} target="_blank">
                              Visitar{" "}
                              <ExternalLink className="ml-2 h-4 w-4" />
                            </Link>
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
}
