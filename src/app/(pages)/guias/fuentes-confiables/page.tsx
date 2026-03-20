
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
    FileText,
    Target,
    Users,
    CheckCircle,
    TrendingUp,
    Share2,
    Book,
    PenTool,
    Lightbulb,
    ExternalLink,
    Scale,
    Library,
    BookCopy,
    BookOpenCheck,
    CalendarCheck,
    ScanEye,
  } from "lucide-react";

const evaluationCriteria = [
    {
      icon: CalendarCheck,
      title: "Currency (Actualidad)",
      description: "La puntualidad de la información. ¿Cuándo se publicó? ¿Está actualizada? ¿Los enlaces funcionan? Para temas de ciencia y tecnología, la actualidad es crucial.",
    },
    {
      icon: Target,
      title: "Relevance (Relevancia)",
      description: "La importancia de la información para tus necesidades. ¿Responde a tu pregunta de investigación? ¿Quién es la audiencia prevista? ¿Es un nivel apropiado (no demasiado básico ni avanzado)?",
    },
    {
      icon: Users,
      title: "Authority (Autoridad)",
      description: "¿Quién es el autor, editor o fuente? ¿Cuáles son sus credenciales? ¿Están calificados para escribir sobre el tema? ¿La URL revela algo sobre el autor o la fuente (ej: .edu, .gov, .org)?",
    },
    {
      icon: BookOpenCheck,
      title: "Accuracy (Exactitud)",
      description: "La fiabilidad y veracidad del contenido. ¿Se puede verificar la información? ¿Ha sido revisada por pares (peer-reviewed)? ¿Hay errores gramaticales o de ortografía?",
    },
    {
      icon: ScanEye,
      title: "Purpose (Propósito)",
      description: "La razón por la que la información existe. ¿El propósito es informar, enseñar, vender, entretener o persuadir? ¿Los autores dejan claros sus propósitos o intenciones? ¿La información es un hecho, una opinión o propaganda?",
    },
];

const sourceTypes = [
    {
        title: "Fuentes Primarias",
        description: "Ofrecen evidencia directa o de primera mano sobre un evento, objeto, persona u obra de arte. Son los materiales originales de la investigación.",
        examples: ["Diarios y cartas", "Entrevistas, discursos", "Reportes de investigación originales", "Patentes, datos crudos", "Obras de arte y literatura"],
        icon: FileText,
      },
      {
        title: "Fuentes Secundarias",
        description: "Interpretan, analizan o comentan las fuentes primarias. Están a un paso de distancia del evento o tema original y a menudo citan fuentes primarias.",
        examples: ["Libros de texto", "Artículos de revisión (review articles)", "Biografías", "Críticas literarias", "Artículos de enciclopedia"],
        icon: Book,
      },
      {
        title: "Fuentes Terciarias",
        description: "Compilan, resumen o indexan fuentes primarias y secundarias. Proporcionan una visión general de un tema y son excelentes puntos de partida.",
        examples: ["Enciclopedias y diccionarios", "Bibliografías", "Guías y manuales", "Bases de datos bibliográficas", "Índices y abstracts"],
        icon: Library,
      },
];


export default function GuideReliableSources() {
  const image = PlaceHolderImages.find((img) => img.id === "44");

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
              Guía: Fuentes de Información Confiables
            </h1>
            <p className="mt-4 max-w-3xl text-lg text-gray-200">
              Aprende a evaluar y seleccionar fuentes de alta calidad para tus trabajos académicos.
            </p>
          </div>
        </div>
      )}

      <div className="space-y-16">
        <section>
          <Card className="transition-shadow duration-300 hover:shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl">¿Por qué es Crucial Evaluar tus Fuentes?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-lg text-muted-foreground">
              <p>En la era digital, cualquiera puede publicar información en línea. Esto significa que no todo lo que encuentras es preciso, objetivo o confiable. Utilizar fuentes de baja calidad puede debilitar tus argumentos, llevar a conclusiones incorrectas y afectar negativamente tu calificación y credibilidad.</p>
              <p className="font-semibold text-foreground">Evaluar tus fuentes es una de las habilidades más importantes en la investigación académica y en la vida diaria.</p>
            </CardContent>
          </Card>
        </section>

        <Separator />

        <section id="craap">
          <h2 className="mb-8 text-center font-headline text-3xl font-bold">
            El Test CRAAP: 5 Criterios para Evaluar Fuentes
          </h2>
          <p className="text-center text-muted-foreground mb-8 max-w-3xl mx-auto">El Test CRAAP es un método fácil de recordar para evaluar la fiabilidad de una fuente. Aplícalo a cualquier libro, artículo o sitio web que consideres usar.</p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {evaluationCriteria.map((criterion, index) => (
              <Card key={index} className="flex flex-col transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                <CardHeader className="flex-row items-center gap-4">
                  <criterion.icon className="h-10 w-10 shrink-0 text-primary" />
                  <CardTitle>{criterion.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{criterion.description}</p>
                </CardContent>
              </Card>
            ))}
             <Card className="md:col-span-2 lg:col-span-3 transition-shadow duration-300 hover:shadow-xl">
                <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                        <Scale className="h-6 w-6 text-primary" />
                        Poniéndolo en Práctica
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">No todas las fuentes cumplirán todos los criterios a la perfección. El objetivo es hacer un juicio informado. Por ejemplo, una fuente primaria histórica como una carta no será "actual", pero su valor de "Autoridad" y "Propósito" como evidencia directa es inmenso. Usa estos criterios como una guía, no como una lista de verificación rígida.</p>
                </CardContent>
            </Card>
          </div>
        </section>

        <Separator />

        <section id="tipos-fuentes">
          <h2 className="mb-8 text-center font-headline text-3xl font-bold">
            Tipos de Fuentes: Primarias, Secundarias y Terciarias
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {sourceTypes.map((source, index) => (
              <Card key={index} className="flex flex-col transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                <CardHeader>
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
                    <source.icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-center">{source.title}</CardTitle>
                  <CardDescription className="text-center">{source.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <h4 className="font-semibold text-center mb-2">Ejemplos:</h4>
                  <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                    {source.examples.map((example, i) => <li key={i}>{example}</li>)}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
        
        <Separator />
        
        <section id="recursos">
          <h2 className="mb-8 text-center font-headline text-3xl font-bold">
            Recursos Adicionales
          </h2>
          <Card>
            <CardContent className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link href="/acceso-abierto" className="block p-4 rounded-lg hover:bg-accent">
                <h4 className="font-semibold text-primary">Recursos de Acceso Abierto</h4>
                <p className="text-sm text-muted-foreground">Explora directorios y buscadores de contenido académico verificado y de alta calidad.</p>
              </Link>
              <Link href="/referencia-y-asesoria" className="block p-4 rounded-lg hover:bg-accent">
                <h4 className="font-semibold text-primary">Asesoría Especializada</h4>
                <p className="text-sm text-muted-foreground">¿Aún tienes dudas sobre una fuente? Agenda una cita con un bibliotecario experto.</p>
              </Link>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
