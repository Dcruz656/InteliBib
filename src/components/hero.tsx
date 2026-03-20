
"use client";

import { useState } from "react";
import { Search, Book } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const [searchTerm, setSearchTerm] = useState("");
  const heroImage = PlaceHolderImages.find((img) => img.id === "6"); // Imagen de la biblioteca

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      // Redirigir al catálogo oficial de la UACJ
      window.open(`https://catalogo.uacj.mx/opac-x/buscar.php?q=${encodeURIComponent(searchTerm)}`, "_blank");
    }
  };

  return (
    <section className="relative w-full py-20 md:py-32 lg:py-40 overflow-hidden">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt="Biblioteca UACJ"
          fill
          className="absolute inset-0 object-cover"
          priority
          data-ai-hint="library building"
        />
      )}
      <div className="absolute inset-0 bg-black/60" />
      <div className="container relative mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center space-y-8 text-center">
          <div className="space-y-4">
            <h1 className="font-headline text-4xl font-bold tracking-tighter text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Tu Puerta al <span className="text-uacj-gold">Conocimiento</span>
            </h1>
            <p className="mx-auto max-w-[700px] text-lg text-gray-200 md:text-xl">
              Accede a miles de recursos, asesoría especializada y espacios de innovación en el Sistema de Bibliotecas de la UACJ.
            </p>
          </div>
          <form 
            onSubmit={handleSearch}
            className="w-full max-w-2xl flex flex-col sm:flex-row gap-3"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Busca libros, artículos, tesis..."
                className="h-12 pl-10 text-lg bg-white/95 text-foreground"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button type="submit" size="lg" className="h-12 px-8 text-lg bg-uacj-blue hover:bg-uacj-blue/90 text-uacj-gold">
              Buscar en Catálogo
            </Button>
          </form>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="outline" size="sm" className="bg-white/10 text-white hover:bg-white/20 border-white/20" asChild>
              <a href="https://www.uacj.mx/bibliotecas/BIVIR/base_datos.html" target="_blank">
                <Book className="mr-2 h-4 w-4" />
                Bases de Datos
              </a>
            </Button>
            <Button variant="outline" size="sm" className="bg-white/10 text-white hover:bg-white/20 border-white/20" asChild>
              <a href="/repositorio">
                Repositorio Institucional
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
