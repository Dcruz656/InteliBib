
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
  BookCheck,
  Zap,
  Download,
  Users,
  Wrench,
  DollarSign,
  Cloud,
  Code,
  FilePlus,
  ExternalLink,
  ChevronRight,
  ClipboardList,
  Wand2
} from "lucide-react";

const managers = [
  {
    name: "Zotero",
    description: "Una herramienta gratuita y de código abierto, ideal para estudiantes e investigadores. Es especialmente potente para capturar fuentes directamente desde el navegador.",
    features: [
      { icon: Zap, text: "Captura web con un solo clic." },
      { icon: Wrench, text: "Altamente personalizable con plugins." },
      { icon: Users, text: "Fuerte comunidad de usuarios y soporte." },
    ],
    cost: "Gratuito",
    storage: "300 MB de almacenamiento gratuito en la nube.",
    link: "https://www.zotero.org/",
  },
  {
    name: "Mendeley",
    description: "Propiedad de Elsevier, combina un gestor de referencias con una red social académica. Excelente para descubrir artículos y conectar con otros investigadores.",
    features: [
      { icon: Cloud, text: "Generoso almacenamiento en la nube (2 GB gratuitos)." },
      { icon: Users, text: "Funciones de red social para descubrir investigaciones." },
      { icon: FilePlus, text: "Buen lector de PDF con capacidad para anotar." },
    ],
    cost: "Gratuito (con planes premium)",
    storage: "2 GB de almacenamiento gratuito.",
    link: "https://www.mendeley.com/",
  },
  {
    name: "EndNote",
    description: "El estándar de la industria, muy robusto y con funciones avanzadas. Es una herramienta de pago, a menudo proporcionada por las instituciones.",
    features: [
      { icon: Code, text: "Integración profunda con Microsoft Word." },
      { icon: ClipboardList, text: "Miles de estilos de citación y plantillas de revistas." },
      { icon: Users, text: "Soporte técnico profesional." },
    ],
    cost: "De pago (licencia)",
    storage: "Almacenamiento ilimitado en la nube (con licencia).",
    link: "https://endnote.com/",
  },
];

const gettingStartedSteps = [
    { text: "Elige el gestor que mejor se adapte a tus necesidades y flujo de trabajo." },
    { text: "Descarga e instala la aplicación de escritorio desde su sitio web oficial." },
    { text: "Instala el 'conector' o extensión para tu navegador web. ¡Este es el paso más importante!" },
    { text: "Comienza a guardar artículos, libros y sitios web en tu biblioteca con un solo clic." },
    { text: "Instala el plugin para tu procesador de textos (Word, LibreOffice) para empezar a citar." },
];

export default function GuideReferenceManagers() {
  const image = PlaceHolderImages.find((img) => img.id === "43");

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
              Guía de Gestores de Referencias
            </h1>
            <p className="mt-4 max-w-3xl text-lg text-gray-200">
              Organiza tu investigación, cita correctamente y ahorra tiempo.
            </p>
          </div>
        </div>
      )}

      <div className="space-y-16">
        <section>
            <Card className="transition-shadow duration-300 hover:shadow-xl">
                <CardHeader>
                    <CardTitle className="text-2xl">¿Qué es un Gestor de Referencias?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-lg text-muted-foreground">
                    <p>Un gestor de referencias (o gestor bibliográfico) es un software que te ayuda a **recopilar, organizar, citar y compartir** tus fuentes de investigación. Es una herramienta indispensable para cualquier estudiante, docente o investigador.</p>
                    <p className="font-semibold text-foreground">En lugar de copiar y pegar citas manualmente, estas herramientas automatizan el proceso, asegurando consistencia y ahorrándote horas de trabajo.</p>
                </CardContent>
            </Card>
        </section>

        <Separator />

        <section>
            <Card className="transition-shadow duration-300 hover:shadow-xl">
                <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-2xl">
                        <Wand2 className="h-6 w-6 text-primary" />
                        <span>Generador de Citas con IA</span>
                    </CardTitle>
                    <CardDescription>
                    Actualmente estamos realizando mantenimiento en el generador de citas. Vuelve más tarde.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">Introduce una URL, DOI, ISBN, o el título y autor de un libro o artículo para generar
          automáticamente la cita en los formatos más comunes.</p>
                </CardContent>
            </Card>
        </section>

        <Separator />

        <section>
          <h2 className="mb-8 text-center font-headline text-3xl font-bold">
            Comparativa de Gestores Populares
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {managers.map((manager) => (
              <Card key={manager.name} className="flex flex-col transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                <CardHeader>
                  <CardTitle>{manager.name}</CardTitle>
                  <CardDescription>{manager.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow space-y-4">
                  <h4 className="font-semibold">Características Clave:</h4>
                  <ul className="space-y-2">
                    {manager.features.map((feature, index) => {
                      const Icon = feature.icon;
                      return (
                        <li key={index} className="flex items-start gap-3">
                          <Icon className="mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                          <span className="text-sm text-muted-foreground">{feature.text}</span>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="flex items-center gap-2 pt-2">
                    <DollarSign className="h-4 w-4" />
                    <span className="text-sm font-medium">{manager.cost}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Cloud className="h-4 w-4" />
                    <span className="text-sm font-medium">{manager.storage}</span>
                  </div>
                </CardContent>
                <CardContent>
                    <Link href={manager.link} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium text-sm flex items-center">
                        Visitar sitio web <ExternalLink className="ml-1 h-4 w-4" />
                    </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator />
        
        <section>
            <h2 className="mb-8 text-center font-headline text-3xl font-bold">
                Cómo Empezar en 5 Pasos
            </h2>
            <div className="space-y-4">
            {gettingStartedSteps.map((step, index) => (
                <Card key={index} className="transition-shadow duration-300 hover:shadow-xl">
                    <CardContent className="p-4 flex items-center gap-4">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                            {index + 1}
                        </div>
                        <p className="flex-grow text-muted-foreground">{step.text}</p>
                    </CardContent>
                </Card>
            ))}
            </div>
        </section>


        <Separator />

        <section>
          <h2 className="mb-8 text-center font-headline text-3xl font-bold">
            Recursos Adicionales
          </h2>
          <Card>
            <CardContent className="pt-6">
              <ul className="list-disc space-y-3 pl-5 text-primary">
                <li>
                  <Link
                    href="/tutoriales"
                    className="hover:underline"
                  >
                    Videotutoriales: Encuentra tutoriales sobre cómo usar Zotero y otras herramientas en nuestra sección de Guías y Tutoriales. <ChevronRight className="inline-block h-4 w-4" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/referencia-y-asesoria"
                    className="hover:underline"
                  >
                    Asesoría Especializada: ¿Aún tienes dudas? Agenda una cita con uno de nuestros bibliotecarios expertos para una sesión personalizada. <ChevronRight className="inline-block h-4 w-4" />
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
