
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
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Globe,
  BookCopy,
  Search,
  ExternalLink,
  GraduationCap,
  Database,
  Library,
  Camera,
  Lightbulb,
  FileClock,
  BookOpen,
} from "lucide-react";

const featuredResources = [
  {
    title: "BASE (Bielefeld Academic Search Engine)",
    description:
      "Uno de los motores de búsqueda más potentes del mundo para recursos académicos.",
    icon: Search,
    href: "https://www.base-search.net/",
  },
  {
    title: "DOAB (Directory of Open Access Books)",
    description:
      "Un índice de búsqueda de libros académicos revisados por pares y publicados bajo una licencia de Acceso Abierto.",
    icon: BookOpen,
    href: "https://www.doabooks.org/",
  },
  {
    title: "DOAJ (Directory of Open Access Journals)",
    description:
      "El directorio global más importante de revistas de acceso abierto de alta calidad.",
    icon: Library,
    href: "https://doaj.org/",
  },
  {
    title: "OpenStax",
    description:
      "Ofrece libros de texto universitarios gratuitos, revisados por pares y de alta calidad.",
    icon: BookCopy,
    href: "https://openstax.org/",
  },
  {
    title: "Redalyc",
    description:
      "Red de Revistas Científicas de América Latina y el Caribe, España y Portugal.",
    icon: Globe,
    href: "https://www.redalyc.org/",
  },
  {
    title: "SciELO",
    description:
      "Una biblioteca electrónica que abarca una colección seleccionada de revistas científicas de Iberoamérica.",
    icon: Globe,
    href: "https://scielo.org/",
  },
].sort((a, b) => a.title.localeCompare(b.title));

const resourceCategories = [
  {
    category: "Archivos de Datos Abiertos (Open Data)",
    icon: Database,
    description:
      "Grandes repositorios de datos gubernamentales, científicos y sociales para análisis.",
    items: [
      {
        title: "Banco Mundial - Datos de Libre Acceso",
        description:
          "Acceso gratuito y abierto a datos sobre el desarrollo en el mundo.",
        href: "https://datos.bancomundial.org/",
      },
      {
        title: "Datos Abiertos de México",
        description:
          "Plataforma del Gobierno de México para explorar, descargar y utilizar conjuntos de datos de diversas instituciones públicas.",
        href: "https://datos.gob.mx/",
      },
      {
        title: "Zenodo",
        description:
          "Un repositorio de investigación de código abierto de uso general, que permite a los investigadores depositar conjuntos de datos, software, informes y cualquier otro artefacto digital relacionado con la investigación.",
        href: "https://zenodo.org/",
      },
    ],
  },
  {
    category: "Bancos de Imágenes y Multimedia",
    icon: Camera,
    description:
      "Fuentes de imágenes, videos y audio con licencias abiertas para la producción de contenido.",
    items: [
      {
        title: "Flickr (Creative Commons)",
        description:
          "Explora millones de fotos con licencias Creative Commons, permitiendo su uso y modificación bajo ciertas condiciones.",
        href: "https://www.flickr.com/creativecommons/",
      },
      {
        title: "Pexels",
        description:
          "Ofrece fotos y videos de stock de alta calidad y completamente gratuitos, bajo su propia licencia.",
        href: "https://www.pexels.com/",
      },
      {
        title: "Unsplash",
        description:
          "Una plataforma con más de 3 millones de fotos de alta resolución gratuitas, donadas por una comunidad de fotógrafos.",
        href: "https://unsplash.com/",
      },
      {
        title: "Wikimedia Commons",
        description:
          "Una colección de más de 100 millones de archivos multimedia de uso libre, que incluye imágenes, sonidos y videos.",
        href: "https://commons.wikimedia.org/",
      },
    ],
  },
  {
    category: "Buscadores y Agregadores OA",
    icon: Search,
    description:
      "Cubre miles de recursos con un solo enlace para máxima eficiencia.",
    items: [
      {
        title: "BASE (Bielefeld Academic Search Engine)",
        description:
          "Uno de los motores de búsqueda más potentes del mundo para recursos académicos, con más de 300 millones de documentos de más de 10,000 proveedores de contenido.",
        href: "https://www.base-search.net/",
      },
      {
        title: "CORE (COnnecting REpositories)",
        description:
          "Agrega millones de artículos de investigación de repositorios y revistas de todo el mundo.",
        href: "https://core.ac.uk/",
      },
      {
        title: "Dialnet",
        description:
          "Uno de los mayores portales bibliográficos del mundo, centrado fundamentalmente en los ámbitos de las Ciencias Humanas, Jurídicas y Sociales de habla hispana.",
        href: "https://dialnet.unirioja.es/",
      },
      {
        title: "Google Scholar",
        description:
          "Permite buscar bibliografía académica, con opciones para encontrar versiones de acceso abierto de muchos artículos.",
        href: "https://scholar.google.com/",
      },
      {
        title: "OAIster",
        description:
          "Un catálogo de millones de registros que representan recursos de acceso abierto de más de 2.000 contribuyentes.",
        href: "https://www.oclc.org/en/oaister.html",
      },
      {
        title: "Paperity",
        description:
          "Agregador multidisciplinario de revistas y artículos de acceso abierto. Ayuda a los lectores a descubrir la investigación y mantenerse al día.",
        href: "https://paperity.org/",
      },
      {
        title: "Redalyc",
        description:
          "Red de Revistas Científicas de América Latina y el Caribe, España y Portugal. Un sistema de indización que integra a su índice las revistas de alta calidad científica y editorial de la región.",
        href: "https://www.redalyc.org/",
      },
      {
        title: "SciELO",
        description:
          "Una biblioteca electrónica que abarca una colección seleccionada de revistas científicas de Iberoamérica.",
        href: "https://scielo.org/",
      },
    ],
  },
  {
    category: "Libros de Texto Abiertos (OER)",
    icon: BookCopy,
    description:
      "Recursos Educativos Abiertos y Libros OA completos, clave para la docencia y el ahorro.",
    items: [
      {
        title: "LibreTexts",
        description:
          "Una plataforma en línea para la construcción, personalización y difusión de Recursos Educativos Abiertos (OER) para fomentar el acceso a la educación.",
        href: "https://libretexts.org/",
      },
      {
        title: "OER Commons",
        description:
          "Una biblioteca pública digital que permite a los educadores encontrar, compartir y crear Recursos Educativos Abiertos (OER).",
        href: "https://www.oercommons.org/",
      },
      {
        title: "OpenStax",
        description:
          "Ofrece libros de texto universitarios gratuitos, revisados por pares y de alta calidad para los cursos más comunes.",
        href: "https://openstax.org/",
      },
      {
        title: "Open Textbook Library",
        description:
          "Una colección de libros de texto de código abierto, revisados por la facultad, que se pueden descargar, editar y distribuir de forma gratuita.",
        href: "https://open.umn.edu/opentextbooks",
      },
    ],
  },
  {
    category: "Repositorios Temáticos y Preprints",
    icon: FileClock,
    description:
      "Accede a la investigación más reciente antes de su revisión por pares.",
    items: [
      {
        title: "arXiv",
        description:
          "Repositorio de preprints en física, matemáticas, informática, biología cuantitativa, y más.",
        href: "https://arxiv.org/",
      },
      {
        title: "bioRxiv",
        description:
          "El servidor de preprints para las ciencias biológicas. Permite a los investigadores compartir su trabajo antes de la certificación por revisión por pares.",
        href: "https://www.biorxiv.org/",
      },
      {
        title: "ChemRxiv",
        description:
          "El servidor de preprints para la comunidad global de química, operado por la American Chemical Society.",
        href: "https://chemrxiv.org/",
      },
      {
        title: "medRxiv",
        description:
          "El servidor de preprints para las ciencias de la salud, que distribuye manuscritos completos pero no publicados sobre ciencias médicas, clínicas y afines.",
        href: "https://www.medrxiv.org/",
      },
      {
        title: "SocArXiv",
        description:
          "Un servidor de preprints para las ciencias sociales, centrado en la rápida difusión de la investigación.",
        href: "https://osf.io/preprints/socarxiv",
      },
    ],
  },
  {
    category: "Revistas Científicas de Alto Impacto",
    icon: Globe,
    description:
      "Directorio selectivo de las mejores revistas de Acceso Abierto por disciplina.",
    items: [
      {
        title: "BioMed Central (BMC)",
        description:
          "Parte de Springer Nature, publica más de 300 revistas de acceso abierto revisadas por pares en ciencia, tecnología y medicina.",
        href: "https://www.biomedcentral.com/",
      },
      {
        title: "Frontiers",
        description:
          "Editorial de revistas de investigación revisadas por pares, de acceso abierto. Es una de las más grandes y de mayor citación.",
        href: "https://www.frontiersin.org/",
      },
      {
        title: "Hindawi",
        description:
          "Editorial con un portafolio de más de 200 revistas de acceso abierto revisadas por pares en una amplia gama de disciplinas científicas y médicas.",
        href: "https://www.hindawi.com/",
      },
      {
        title: "MDPI (Multidisciplinary Digital Publishing Institute)",
        description:
          "Editorial de más de 400 revistas científicas de acceso abierto revisadas por pares, cubriendo una amplia gama de disciplinas.",
        href: "https://www.mdpi.com/",
      },
      {
        title: "Public Library of Science (PLoS)",
        description:
          "Una editorial sin fines de lucro con una biblioteca de revistas de acceso abierto y otra literatura científica.",
        href: "https://plos.org/",
      },
    ],
  },
].sort((a, b) => a.category.localeCompare(b.category));

export default function OpenAccessPage() {
  const image = PlaceHolderImages.find((img) => img.id === "12");
  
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
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 p-4 text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Recursos de Acceso Abierto
            </h1>
            <p className="mt-4 max-w-3xl text-lg text-gray-200">
              Explora un universo de conocimiento gratuito. El Acceso Abierto
              (Open Access) permite el acceso libre y sin restricciones a la
              literatura científica y académica.
            </p>
          </div>
        </div>
      )}

      <section className="mb-16">
        <h2 className="mb-8 text-center font-headline text-3xl font-bold">
          Recursos Destacados
        </h2>
        <Carousel
          className="w-full"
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
                    <Card className="flex h-full flex-col text-center transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                      <CardHeader>
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <Icon className="h-8 w-8" />
                        </div>
                        <CardTitle>{resource.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="flex flex-grow flex-col justify-between">
                        <p className="mb-4 text-muted-foreground">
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
              <AccordionTrigger className="flex flex-col gap-3 rounded-lg bg-secondary p-4 text-center text-xl font-semibold no-underline hover:bg-accent md:flex-row md:text-left">
                <CategoryIcon className="h-7 w-7 flex-shrink-0 text-primary" />
                <div className="flex-grow">
                  {category.category}
                  <p className="text-sm font-normal text-muted-foreground">
                    {category.description}
                  </p>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-4">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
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
