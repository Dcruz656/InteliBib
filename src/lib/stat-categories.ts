
import { Book, Users, MessageSquareQuote, Calendar } from "lucide-react";

export interface StatCategory {
    id: 'loans' | 'users' | 'advisory' | 'courses';
    label: string;
    placeholder: string;
    icon: React.ElementType;
}

export const STAT_CATEGORIES: StatCategory[] = [
    {
      id: "loans",
      label: "Préstamos del mes",
      placeholder: "150",
      icon: Book,
    },
    {
      id: "users",
      label: "Usuarios atendidos",
      placeholder: "300",
      icon: Users,
    },
    {
      id: "advisory",
      label: "Asesorías realizadas",
      placeholder: "25",
      icon: MessageSquareQuote,
    },
    {
      id: "courses",
      label: "Cursos Impartidos",
      placeholder: "5",
      icon: Calendar,
    },
];
