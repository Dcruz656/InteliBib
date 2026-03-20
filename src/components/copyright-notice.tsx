"use client";

import { useState, useEffect } from "react";

export function CopyrightNotice() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <p className="flex-1 text-center text-xs sm:text-left">
      &copy; {year} IntelliLib. Todos los derechos reservados. Sistemas
      Inteligentes.
    </p>
  );
}
