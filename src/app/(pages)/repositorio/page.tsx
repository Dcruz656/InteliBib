
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Search,
  Book,
  FileText,
  GraduationCap,
  Presentation,
  Database,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const categories = [
  {
    name: "Tesis y Disertaciones",
    icon: GraduationCap,
    description: "Trabajos de grado y posgrado de estudiantes de la UACJ.",
  },
  {
    name: "Artículos de Investigación",
    icon: FileText,
    description: "Publicaciones académicas de nuestros investigadores.",
  },
  {
    name: "Libros y Capítulos",
    icon: Book,
    description: "Libros completos y capítulos publicados por la UACJ.",
  },
  {
    name: "Material de Conferencia",
    icon: Presentation,
    description: "Presentaciones y ponencias de congresos y simposios.",
  },
  {
    name: "Conjuntos de Datos",
    icon: Database,
    description: "Datos de investigación para su reutilización y análisis.",
  },
];

const recentSubmissions = [
    { title: "Análisis de la deserción escolar en educación superior", author: "Dra. María Rodríguez", year: 2023 },
    { title: "Impacto de las redes sociales en la salud mental de los jóvenes", author: "Dr. Juan Pérez", year: 2023 },
    { title: "Desarrollo de un nuevo material polimérico biodegradable", author: "M.C. Ana García", year: 2023 },
];

const popularSubmissions = [
    { title: "Estudio sobre la calidad del aire en Ciudad Juárez", author: "Dr. Carlos Sánchez", year: 2022 },
    { title: "La historia del arte mural en la frontera norte", author: "Lic. Sofía Martínez", year: 2021 },
    { title: "Modelo predictivo para el consumo de energía en edificios inteligentes", author: "Dr. Luis Hernández", year: 2022 },
]


export default function RepositoryPage() {
  const image = PlaceHolderImages.find((img) => img.id === "11");

  return (
    <div className="container mx-auto max-w-7xl py-12 px-4 sm:px-6 lg:px-8">
      <div className="mb-12">
        {image && (
          <div className="relative h-64 w-full overflow-hidden rounded-lg shadow-lg mb-8">
            <Image
              src={image.imageUrl}
              alt={image.description}
              fill
              className="object-cover"
              data-ai-hint={image.imageHint}
            />
             <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center p-4">
                <h1 className="font-headline text-4xl font-bold tracking-tight text-white sm:text-5xl">
                    Repositorio Institucional
                </h1>
                <p className="mt-4 text-lg text-gray-200">
                    Accede a la producción científica y académica de la UACJ.
                </p>
            </div>
          </div>
        )}

        <Card className="max-w-3xl mx-auto transition-transform duration-300 hover:scale-105 hover:shadow-xl">
          <CardHeader>
            <CardTitle>Buscar en el Repositorio</CardTitle>
            <CardDescription>
              Encuentra tesis, artículos, libros y más recursos producidos por
              la comunidad universitaria.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex w-full items-center space-x-2">
              <Input
                type="text"
                placeholder="Buscar por título, autor, palabra clave..."
                className="flex-1"
              />
              <Button type="submit">
                <Search className="h-4 w-4 mr-2" />
                Buscar
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-16">
        <section>
          <h2 className="mb-8 text-center font-headline text-3xl font-bold">
            Explorar por Categoría
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {categories.map((category) => (
              <Card key={category.name} className="text-center transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                <CardHeader>
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <category.icon className="h-8 w-8" />
                  </div>
                </CardHeader>
                <CardContent>
                  <h3 className="text-lg font-semibold">{category.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{category.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <section>
                <h2 className="mb-6 font-headline text-2xl font-bold">
                    Colecciones Recientes
                </h2>
                <div className="space-y-4">
                    {recentSubmissions.map((item, index) => (
                        <Card key={index} className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                            <CardContent className="p-4">
                                <Link href="#" className="font-semibold text-primary hover:underline">{item.title}</Link>
                                <p className="text-sm text-muted-foreground">{item.author} ({item.year})</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>
            <section>
                <h2 className="mb-6 font-headline text-2xl font-bold">
                    Más Populares
                </h2>
                <div className="space-y-4">
                    {popularSubmissions.map((item, index) => (
                        <Card key={index} className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                            <CardContent className="p-4">
                                <Link href="#" className="font-semibold text-primary hover:underline">{item.title}</Link>
                                <p className="text-sm text-muted-foreground">{item.author} ({item.year})</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>
        </div>

      </div>
    </div>
  );
}
