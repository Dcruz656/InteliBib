
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  CONSULTATION_SERVICES,
  DIGITAL_RESOURCES,
  ADDITIONAL_SERVICES,
  ADMINISTRATIVE_SERVICES,
  EVALUATION_AND_IMPROVEMENT,
} from "@/lib/constants";
import {
  BookMarked,
  BookOpenCheck,
  BellRing,
  DatabaseZap,
  FileSearch,
  Library,
  Newspaper,
  Router,
  Unlock,
  UserCheck,
  Copy,
  Printer,
  Users,
  Laptop,
  Undo2,
  BadgeDollarSign,
  FileCheck,
  Star,
  TrendingUp,
  type LucideProps,
} from "lucide-react";

const CONSULTATION_ICONS: { [key: string]: React.FC<LucideProps> } = {
  UserCheck,
  BookOpenCheck,
  FileSearch,
  BellRing,
  DatabaseZap,
};

const DIGITAL_ICONS: { [key: string]: React.FC<LucideProps> } = {
  Library,
  Unlock,
  Newspaper,
  BookMarked,
  Router,
};

const ADDITIONAL_ICONS: { [key: string]: React.FC<LucideProps> } = {
  Copy,
  Printer,
  Users,
  Laptop,
};

const ADMINISTRATIVE_ICONS: { [key: string]: React.FC<LucideProps> } = {
  Undo2,
  BadgeDollarSign,
  FileCheck,
};

const EVALUATION_ICONS: { [key: string]: React.FC<LucideProps> } = {
  Star,
  TrendingUp,
};

export default function ServicesPage() {
  return (
    <div className="container mx-auto max-w-7xl py-12 px-4 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          Nuestros Servicios
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Descubre cómo podemos apoyar tu aprendizaje e investigación.
        </p>
      </div>

      <div className="space-y-16">
        <section>
          <h2 className="mb-8 text-center font-headline text-3xl font-bold">
            Servicios de Consulta y Referencia Especializada
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {CONSULTATION_SERVICES.map((service) => {
              const Icon = CONSULTATION_ICONS[service.icon];
              return (
                <Card key={service.title} className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                  <CardHeader className="flex-row items-center gap-4">
                    {Icon && <Icon className="h-10 w-10 text-primary" />}
                    <CardTitle>{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section>
          <h2 className="mb-8 text-center font-headline text-3xl font-bold">
            Acceso a Recursos Digitales
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {DIGITAL_RESOURCES.map((resource) => {
              const Icon = DIGITAL_ICONS[resource.icon];
              return (
                <Card key={resource.title} className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                  <CardHeader className="flex-row items-center gap-4">
                    {Icon && <Icon className="h-10 w-10 text-primary" />}
                    <CardTitle>{resource.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {resource.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section>
          <h2 className="mb-8 text-center font-headline text-3xl font-bold">
            Servicios Complementarios
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-2">
            {ADDITIONAL_SERVICES.map((service) => {
              const Icon = ADDITIONAL_ICONS[service.icon];
              return (
                <Card key={service.title} className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                  <CardHeader className="flex-row items-center gap-4">
                    {Icon && <Icon className="h-10 w-10 text-primary" />}
                    <CardTitle>{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section>
          <h2 className="mb-8 text-center font-headline text-3xl font-bold">
            Servicios Administrativos
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {ADMINISTRATIVE_SERVICES.map((service) => {
              const Icon = ADMINISTRATIVE_ICONS[service.icon];
              return (
                <Card key={service.title} className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                  <CardHeader className="flex-row items-center gap-4">
                    {Icon && <Icon className="h-10 w-10 text-primary" />}
                    <CardTitle>{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section>
          <h2 className="mb-8 text-center font-headline text-3xl font-bold">
            Evaluación y Mejora Continua
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {EVALUATION_AND_IMPROVEMENT.map((service) => {
              const Icon = EVALUATION_ICONS[service.icon];
              return (
                <Card key={service.title} className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                  <CardHeader className="flex-row items-center gap-4">
                    {Icon && <Icon className="h-10 w-10 text-primary" />}
                    <CardTitle>{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
