import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Link from 'next/link';
import {
  Gavel,
  BookCopy,
  CircleAlert,
  Users,
  Building,
  Laptop,
  Printer,
  BookOpen,
  Volume2,
  PhoneOff,
  Trash2,
  UserCheck
} from "lucide-react";

const generalPolicies = [
    {
        title: "Silencio y Ambiente de Estudio",
        icon: Volume2,
        description: "Mantener un tono de voz bajo y el celular en modo silencio. Utilizar audífonos para contenido multimedia. Las zonas de silencio absoluto deben respetarse en todo momento."
    },
    {
        title: "Uso de Espacios y Mobiliario",
        icon: Building,
        description: "Cuidar el mobiliario y mantener limpias las áreas de trabajo. No se permite introducir alimentos y bebidas (excepto agua en recipientes cerrados)."
    },
    {
        title: "Respeto a los Demás y al Personal",
        icon: UserCheck,
        description: "Dirigirse con respeto a todos los miembros de la comunidad. Seguir las indicaciones del personal de la biblioteca, quienes están para asegurar un ambiente adecuado para todos."
    },
    {
        title: "Cuidado del Acervo",
        icon: BookCopy,
        description: "Los materiales son patrimonio de la comunidad. Es responsabilidad de todos cuidarlos, evitando maltratarlos, marcarlos o dañarlos."
    }
];

const serviceGuidelines = [
  {
    title: "Préstamo Externo (Circulación)",
    icon: BookCopy,
    guidelines: [
      "Permite a estudiantes, docentes e investigadores retirar hasta 10 materiales por 15 días.",
      "Se puede realizar una renovación en línea por 15 días adicionales, siempre que el material no esté reservado.",
      "No aplica para colecciones especiales, obras de consulta, publicaciones periódicas o tesis.",
    ],
  },
  {
    title: "Préstamo Interno (Consulta en Sala)",
    icon: BookOpen,
    guidelines: [
        "Permite el uso de cualquier material (incluyendo los de consulta) dentro de las instalaciones de la biblioteca.",
        "No hay límite en la cantidad de materiales que se pueden consultar en sala.",
        "Los materiales deben ser devueltos al mostrador o a los carritos designados al finalizar su uso.",
    ]
  },
  {
    title: "Sanciones (Retrasos, Pérdida o Daño)",
    icon: CircleAlert,
    guidelines: [
      "Retraso en devolución: Multa de $3.00 M.N. por día y por material.",
      "Pérdida o daño: Se deberá reponer el material (misma edición o más reciente) y cubrir un costo de $324.00 M.N. por proceso técnico.",
      "El servicio de préstamo se suspende hasta que se cubran los adeudos o se reponga el material.",
    ],
  },
  {
    title: "Préstamo de Cubículos de Estudio",
    icon: Users,
    guidelines: [
        "Requiere un mínimo de 3 y un máximo de 8 personas.",
        "El préstamo es por un máximo de 2 horas, renovable una vez si no hay lista de espera.",
        "Se retiene la credencial de la UACJ de quien realiza la solicitud.",
        "Los usuarios son responsables de mantener el cubículo limpio y en buen estado.",
    ]
  },
  {
    title: "Préstamo Interbibliotecario",
    icon: Building,
    guidelines: [
        "Permite solicitar libros y artículos no disponibles en el acervo de la UACJ a otras instituciones en convenio.",
        "El costo y tiempo de entrega varían según la ubicación de la biblioteca prestataria.",
        "La solicitud se realiza a través del formulario en línea en la página del servicio.",
    ]
  },
  {
    title: "Uso de Equipo de Cómputo",
    icon: Laptop,
    guidelines: [
        "El uso es exclusivo para fines académicos y de investigación.",
        "Está prohibido instalar software, cambiar la configuración del sistema o acceder a sitios no permitidos.",
        "El tiempo de uso puede ser limitado durante periodos de alta demanda para garantizar el acceso a todos.",
    ]
  },
  {
    title: "Impresiones y Fotocopiado",
    icon: Printer,
    guidelines: [
        "Servicio disponible para la reproducción de materiales con fines académicos.",
        "El fotocopiado está sujeto a las leyes de derechos de autor vigentes.",
        "Costo de impresión: $1.00 por página. Costo de fotocopia: $0.50 por página (sujeto a cambios).",
    ]
  }
];

export default function PoliciesPage() {
  return (
    <div className="container mx-auto max-w-7xl py-12 px-4 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          Políticas y Lineamientos
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Conoce las normativas que rigen el uso de nuestros servicios y
          recursos.
        </p>
      </div>

      <div className="space-y-12">
        <section>
          <h2 className="mb-8 text-center font-headline text-3xl font-bold">
            Políticas Generales de Conducta
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {generalPolicies.map((policy) => {
                const Icon = policy.icon;
                if (policy.title === "Silencio y Ambiente de Estudio") {
                    return (
                        <Link href="/politicas/silencio" key={policy.title} className="flex no-underline">
                            <Card className="transition-transform duration-300 hover:scale-105 hover:shadow-xl w-full">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-3">
                                        <Icon className="h-6 w-6 text-primary" />
                                        <span>{policy.title}</span>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">{policy.description}</p>
                                </CardContent>
                            </Card>
                        </Link>
                    );
                }
                return (
                    <Card key={policy.title} className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-3">
                                <Icon className="h-6 w-6 text-primary" />
                                <span>{policy.title}</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{policy.description}</p>
                        </CardContent>
                    </Card>
                );
            })}
          </div>
        </section>

        <Separator />

        <section>
            <h2 className="mb-8 text-center font-headline text-3xl font-bold">
                Lineamientos Específicos por Servicio
            </h2>
            <div className="space-y-8">
                {serviceGuidelines.map((service) => (
                <Card key={service.title} className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                    <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                        <service.icon className="h-7 w-7 text-primary" />
                        <span>{service.title}</span>
                    </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                            {service.guidelines.map((guideline, index) => (
                                <li key={index}>{guideline}</li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
                ))}
            </div>
        </section>
      </div>
    </div>
  );
}
