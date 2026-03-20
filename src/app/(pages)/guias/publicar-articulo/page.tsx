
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
  Search,
  Send,
  Users,
  CheckCircle,
  TrendingUp,
  Share2,
  Book,
  PenTool,
  Lightbulb,
  ExternalLink,
} from "lucide-react";

const manuscriptSections = [
  {
    icon: Lightbulb,
    title: "Título, Resumen (Abstract) y Palabras Clave",
    description:
      "El título debe ser conciso e informativo. El resumen es la ventana a tu trabajo (típicamente 150-250 palabras) y debe incluir objetivos, métodos, resultados y conclusiones. Las palabras clave son esenciales para la visibilidad.",
  },
  {
    icon: Book,
    title: "Introducción y Revisión de Literatura",
    description:
      "Presenta el contexto, la importancia del problema, el estado del arte y la brecha de conocimiento que tu investigación busca llenar. Define claramente tus objetivos y pregunta de investigación.",
  },
  {
    icon: Target,
    title: "Materiales y Métodos",
    description:
      "Describe con suficiente detalle cómo realizaste tu investigación para que otros puedan replicarla. Incluye el diseño del estudio, participantes, instrumentos y procedimientos de análisis de datos.",
  },
  {
    icon: TrendingUp,
    title: "Resultados",
    description:
      "Presenta tus hallazgos de manera objetiva y clara, sin interpretaciones. Utiliza tablas, figuras y gráficos para visualizar los datos de forma efectiva.",
  },
  {
    icon: PenTool,
    title: "Discusión y Conclusiones",
    description:
      "Interpreta tus resultados, compáralos con la literatura existente, discute las implicaciones, reconoce las limitaciones de tu estudio y sugiere futuras líneas de investigación. Finaliza con una conclusión sólida.",
  },
  {
    icon: FileText,
    title: "Referencias y Agradecimientos",
    description:
      "Cita todas las fuentes utilizadas siguiendo un estilo de citación consistente (APA, MLA, etc.). En los agradecimientos, reconoce a las personas e instituciones que apoyaron tu trabajo.",
  },
];

const journalSelectionFactors = [
  {
    title: "Alcance y Enfoque (Scope)",
    description:
      "Asegúrate de que el tema de tu artículo encaje perfectamente con los temas que publica la revista. Lee la sección 'About' o 'Aims and Scope' de la revista.",
  },
  {
    title: "Factor de Impacto e Indexación",
    description:
      "Considera el prestigio de la revista (JCR, Scopus). Revistas de alto impacto suelen tener mayor visibilidad pero también son más competitivas.",
  },
  {
    title: "Audiencia",
    description:
      "¿A quién quieres llegar? ¿Investigadores de tu campo, profesionales, o un público más amplio? Elige una revista que se alinee con tu audiencia objetivo.",
  },
  {
    title: "Acceso Abierto (Open Access)",
    description:
      "Decide si prefieres publicar en una revista de acceso abierto (mayor visibilidad) o de suscripción. Ten en cuenta los posibles costos (APCs).",
  },
  {
    title: "Tiempos de Revisión y Publicación",
    description:
      "Algunas revistas publican sus tiempos promedio desde el envío hasta la decisión. Esto puede ser un factor importante si necesitas una publicación rápida.",
  },
];

const submissionProcessSteps = [
  {
    icon: Send,
    title: "Envío (Submission)",
    description:
      "Sigue las 'Instrucciones para Autores' de la revista al pie de la letra. El envío se realiza a través de un sistema en línea (como ScholarOne o Editorial Manager). Prepara una carta de presentación (cover letter) convincente.",
  },
  {
    icon: Search,
    title: "Revisión Editorial Inicial",
    description:
      "El editor jefe o un editor asociado revisará si tu manuscrito cumple con los requisitos básicos de la revista (formato, alcance). Si no los cumple, puede ser rechazado sin revisión (desk rejection).",
  },
  {
    icon: Users,
    title: "Revisión por Pares (Peer Review)",
    description:
      "Si pasa el primer filtro, el manuscrito se envía a 2 o 3 expertos en el campo (revisores) de forma anónima. Ellos evaluarán la calidad, originalidad y rigor de tu investigación y harán comentarios.",
  },
  {
    icon: CheckCircle,
    title: "Decisión Editorial",
    description:
      "Basado en los comentarios de los revisores, el editor tomará una de las siguientes decisiones: Aceptado, Revisiones Menores, Revisiones Mayores, o Rechazado.",
  },
];

export default function GuidePublishArticle() {
  const image = PlaceHolderImages.find((img) => img.id === "42");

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
              Guía: Cómo Publicar un Artículo Científico
            </h1>
            <p className="mt-4 max-w-3xl text-lg text-gray-200">
              Un recorrido por el proceso de publicación académica, desde el
              manuscrito hasta el impacto.
            </p>
          </div>
        </div>
      )}

      <div className="space-y-16">
        <section id="fase1">
          <h2 className="mb-8 text-center font-headline text-3xl font-bold">
            Fase 1: Preparación del Manuscrito
          </h2>
          <div className="space-y-6">
            {manuscriptSections.map((section, index) => {
              const Icon = section.icon;
              return (
                <Card
                  key={index}
                  className="transition-shadow duration-300 hover:shadow-xl"
                >
                  <CardHeader className="flex flex-row items-center gap-4">
                    <Icon className="h-10 w-10 flex-shrink-0 text-primary" />
                    <div>
                      <CardTitle>{section.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {section.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <Separator />

        <section id="fase2">
          <h2 className="mb-8 text-center font-headline text-3xl font-bold">
            Fase 2: Selección de la Revista Adecuada
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {journalSelectionFactors.map((factor, index) => (
              <Card
                key={index}
                className="flex flex-col transition-transform duration-300 hover:scale-105 hover:shadow-xl"
              >
                <CardHeader>
                  <CardTitle>{factor.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{factor.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator />

        <section id="fase3">
          <h2 className="mb-8 text-center font-headline text-3xl font-bold">
            Fase 3: Proceso de Envío y Revisión
          </h2>
          <div className="space-y-6">
            {submissionProcessSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Card
                  key={index}
                  className="transition-shadow duration-300 hover:shadow-xl"
                >
                  <CardHeader className="flex flex-row items-center gap-4">
                    <Icon className="h-8 w-8 flex-shrink-0 text-primary" />
                    <CardTitle>{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{step.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <Separator />

        <section id="fase4">
          <h2 className="mb-8 text-center font-headline text-3xl font-bold">
            Fase 4: Post-Aceptación y Difusión
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader className="flex flex-row items-center gap-4">
                <Share2 className="h-8 w-8 flex-shrink-0 text-primary" />
                <CardTitle>Promoción y Difusión</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Una vez publicado, comparte tu artículo en redes sociales
                  académicas (ResearchGate, Academia.edu), en tu perfil
                  institucional y en congresos para maximizar su impacto.
                </p>
              </CardContent>
            </Card>
            <Card className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader className="flex flex-row items-center gap-4">
                <TrendingUp className="h-8 w-8 flex-shrink-0 text-primary" />
                <CardTitle>Métricas y Altmetrics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Sigue el impacto de tu trabajo a través de citas (Google
                  Scholar, Scopus) y métricas alternativas (menciones en redes
                  sociales, noticias, etc.) para entender su alcance.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator />

        <section id="recursos">
          <h2 className="mb-8 text-center font-headline text-3xl font-bold">
            Recursos Adicionales
          </h2>
          <Card>
            <CardContent className="pt-6">
                <ul className="list-disc space-y-3 pl-5 text-primary">
                    <li>
                        <Link href="https://jane.biosemantics.org/" target="_blank" rel="noopener noreferrer" className="hover:underline">
                            JANE (Journal/Author Name Estimator): Pega tu resumen para encontrar revistas relevantes. <ExternalLink className="inline-block h-4 w-4" />
                        </Link>
                    </li>
                     <li>
                        <Link href="/recursos-ia" className="hover:underline">
                           Herramientas de IA para la Escritura: Usa asistentes como Grammarly o QuillBot para mejorar tu redacción.
                        </Link>
                    </li>
                     <li>
                        <Link href="/referencia-y-asesoria" className="hover:underline">
                           Asesoría Especializada: Contacta a nuestros bibliotecarios para recibir ayuda personalizada en tu proceso de publicación.
                        </Link>
                    </li>
                </ul>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
