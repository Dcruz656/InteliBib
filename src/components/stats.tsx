
'use client';

import { useMemo } from 'react';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { Card, CardContent } from "@/components/ui/card";
import { Book, Users, MessageSquareQuote, Calendar, BarChart, Loader } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Stats() {
  const firestore = useFirestore();

  const statsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'monthlyStats');
  }, [firestore]);

  const { data: statsData, isLoading } = useCollection(statsQuery);

  const totals = useMemo(() => {
    if (!statsData) {
      return { loans: 0, users: 0, advisory: 0, courses: 0 };
    }
    return statsData.reduce(
      (acc, stat: any) => {
        acc.loans += stat.loans || 0;
        acc.users += stat.users || 0;
        acc.advisory += stat.advisory || 0;
        acc.courses += stat.courses || 0;
        return acc;
      },
      { loans: 0, users: 0, advisory: 0, courses: 0 }
    );
  }, [statsData]);

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toLocaleString();
  };

  const statsCards = [
    {
      icon: Book,
      value: formatNumber(totals.loans),
      label: "Préstamos Externos",
    },
    {
      icon: Users,
      value: formatNumber(totals.users),
      label: "Usuarios Atendidos",
    },
    {
      icon: MessageSquareQuote,
      value: formatNumber(totals.advisory),
      label: "Asesorías Realizadas",
    },
    {
      icon: Calendar,
      value: formatNumber(totals.courses),
      label: "Cursos Impartidos",
    },
  ];

  return (
    <section className="w-full bg-secondary py-10 md:py-14 lg:py-16">
      <div className="container mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                Nuestra Biblioteca en Números
            </h2>
            <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
                El impacto de nuestros recursos y comunidad en cifras.
            </p>
            <div className="mt-6">
                <Button asChild variant="outline">
                    <Link href="/estadisticas">
                        <BarChart className="mr-2 h-4 w-4" />
                        Ver Dashboard
                    </Link>
                </Button>
            </div>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, index) => (
              <Card key={index} className="text-center bg-primary text-primary-foreground">
                <CardContent className="p-6 flex flex-col items-center justify-center h-48">
                  <Loader className="h-8 w-8 animate-spin" />
                </CardContent>
              </Card>
            ))
          ) : (
            statsCards.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="text-center bg-primary text-primary-foreground transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                  <CardContent className="p-6">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground">
                      <Icon className="h-8 w-8" />
                    </div>
                    <p className="text-4xl font-bold">{stat.value}</p>
                    <p className="text-sm text-primary-foreground/80">{stat.label}</p>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}

    