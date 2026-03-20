
'use client';

import { useMemo, useState, useEffect } from 'react';
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Cell } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { useCollection, useMemoFirebase, useUser } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { Loader, FileDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import jsPDF from 'jspdf';
import * as XLSX from 'xlsx';
import { LIBRARY_BRANCHES } from '@/lib/constants';
import { Label } from '@/components/ui/label';

type UserRole = 'user' | 'bibliotecario' | 'superadmin';
const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

export default function EstadisticasPage() {
    const firestore = useFirestore();
    const { user, isUserLoading } = useUser();
    const [role, setRole] = useState<UserRole>('user');
    
    const [filters, setFilters] = useState({
        library: 'all',
        startMonth: '1',
        startYear: '2020',
        endMonth: String(new Date().getMonth() + 1),
        endYear: String(new Date().getFullYear()),
    });

     useEffect(() => {
        if (!isUserLoading && user) {
            // In a real app, you'd get the role from custom claims or your database
            setRole('superadmin'); 
        }
    }, [user, isUserLoading]);

    const statsQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return collection(firestore, 'monthlyStats');
    }, [firestore]);

    const { data: statsData, isLoading } = useCollection(statsQuery);

    const chartData = useMemo(() => {
        const result = {
            monthlyLoans: [],
            usersByLibrary: [],
            advisoryAndCourses: [],
            coursesByMonth: [],
            rawData: [],
        };
        
        if (!statsData) {
            return result;
        }

        const startDate = new Date(parseInt(filters.startYear), parseInt(filters.startMonth) - 1, 1);
        const endDate = new Date(parseInt(filters.endYear), parseInt(filters.endMonth), 0);

        const filteredData = statsData.filter((stat: any) => {
            const statDate = new Date(stat.year, stat.month - 1, 1);
            const inLibrary = filters.library === 'all' || stat.library === filters.library;
            const inDateRange = statDate >= startDate && statDate <= endDate;
            return inLibrary && inDateRange;
        });
        
        result.rawData = filteredData as [];

        const monthlyLoansMap = new Map<string, number>();
        const usersByLibraryMap = new Map<string, number>();
        const advisoryTotal = filteredData.reduce((sum, stat) => sum + (stat.advisory || 0), 0);
        const coursesTotal = filteredData.reduce((sum, stat) => sum + (stat.courses || 0), 0);
        const coursesByMonthMap = new Map<string, number>();

        filteredData.forEach(stat => {
            const monthName = monthNames[stat.month - 1];
            const monthKey = `${stat.year}-${monthName}`;
            
            monthlyLoansMap.set(monthKey, (monthlyLoansMap.get(monthKey) || 0) + stat.loans);

            const libraryShortName = stat.library.match(/\(([^)]+)\)/)?.[1] || stat.library;
            usersByLibraryMap.set(libraryShortName, (usersByLibraryMap.get(libraryShortName) || 0) + stat.users);
            
            coursesByMonthMap.set(monthKey, (coursesByMonthMap.get(monthKey) || 0) + (stat.courses || 0));
        });

        result.monthlyLoans = Array.from(monthlyLoansMap.entries()).map(([month, loans]) => ({ month, loans })).sort((a,b) => new Date(a.month.replace(/-/g, ' 1, ')).getTime() - new Date(b.month.replace(/-/g, ' 1, ')).getTime()) as [];
        result.usersByLibrary = Array.from(usersByLibraryMap.entries()).map(([library, users]) => ({ library, users })) as [];
        
        result.advisoryAndCourses = [
            { name: 'Asesorías', value: advisoryTotal, fill: "hsl(var(--chart-1))" },
            { name: 'Cursos', value: coursesTotal, fill: "hsl(var(--chart-2))" }
        ] as [];

        result.coursesByMonth = Array.from(coursesByMonthMap.entries()).map(([month, courses]) => ({ month, courses })).sort((a,b) => new Date(a.month.replace(/-/g, ' 1, ')).getTime() - new Date(b.month.replace(/-/g, ' 1, ')).getTime()) as [];

        return result;

    }, [statsData, filters]);

    const handleFilterChange = (filterName: string, value: string) => {
        setFilters(prev => ({ ...prev, [filterName]: value }));
    };

    const handleDownload = (format: 'pdf' | 'xls') => {
        const filteredData = chartData.rawData;

        if (filteredData.length === 0) {
            alert("No hay datos para descargar con los filtros seleccionados.");
            return;
        }

        if (format === 'pdf') {
            downloadPDF(filteredData);
        } else if (format === 'xls') {
            downloadXLS(filteredData);
        }
    };

    const downloadPDF = (data: any[]) => {
        const doc = new jsPDF();
        doc.text("Reporte de Estadísticas de la Biblioteca", 10, 10);
        let y = 20;
        data.forEach((stat: any) => {
            const period = `${monthNames[stat.month-1]} ${stat.year}`;
            let line = `${stat.library} (${period}): Préstamos - ${stat.loans}, Usuarios - ${stat.users}, Asesorías - ${stat.advisory}, Cursos - ${stat.courses}`;
            if (y > 280) {
                doc.addPage();
                y = 10;
            }
            doc.text(line, 10, y);
            y += 7;
        });
        doc.save("reporte-estadisticas.pdf");
    };

    const downloadXLS = (data: any[]) => {
        const worksheetData = data.map((stat: any) => ({
            Biblioteca: stat.library,
            Mes: monthNames[stat.month-1],
            Año: stat.year,
            'Préstamos': stat.loans,
            'Usuarios Atendidos': stat.users,
            'Asesorías': stat.advisory,
            'Cursos Impartidos': stat.courses,
        }));
        const worksheet = XLSX.utils.json_to_sheet(worksheetData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Estadísticas");
        XLSX.writeFile(workbook, "reporte-estadisticas.xlsx");
    };
    
    const years = Array.from({ length: 11 }, (_, i) => String(new Date().getFullYear() - i));
    const months = Array.from({ length: 12 }, (_, i) => ({ value: String(i + 1), label: monthNames[i] }));


    if (isLoading || isUserLoading) {
        return (
          <div className="flex h-screen items-center justify-center">
            <Loader className="h-16 w-16 animate-spin" />
            <p className="ml-4 text-lg">Cargando datos del dashboard...</p>
          </div>
        );
    }
    
  return (
    <div className="container mx-auto max-w-7xl py-12 px-4 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          Dashboard de Estadísticas
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Visualiza el impacto y el uso de los servicios de la biblioteca a lo largo del tiempo.
        </p>
      </div>
      
      {(role === 'bibliotecario' || role === 'superadmin') && (
        <Card className="mb-8 transition-transform duration-300 hover:scale-105 hover:shadow-xl">
            <CardHeader>
                <CardTitle>Descargar Reportes</CardTitle>
                <CardDescription>Filtra y exporta los datos estadísticos en el formato que prefieras.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <Label htmlFor="filter-library">Biblioteca</Label>
                    <Select value={filters.library} onValueChange={(value) => handleFilterChange('library', value)}>
                        <SelectTrigger id="filter-library">
                            <SelectValue placeholder="Selecciona biblioteca" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Todas las Bibliotecas</SelectItem>
                            {LIBRARY_BRANCHES.map(branch => (
                                <SelectItem key={branch.name} value={branch.name}>{branch.name}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="w-full">
                        <Label htmlFor="startMonth">Mes Inicio</Label>
                        <Select value={filters.startMonth} onValueChange={(value) => handleFilterChange('startMonth', value)}>
                            <SelectTrigger id="startMonth"><SelectValue /></SelectTrigger>
                            <SelectContent>{months.map(m => <SelectItem key={m.value} value={m.value}>{m.label}</SelectItem>)}</SelectContent>
                        </Select>
                    </div>
                    <div className="w-full">
                        <Label htmlFor="startYear">Año Inicio</Label>
                        <Select value={filters.startYear} onValueChange={(value) => handleFilterChange('startYear', value)}>
                            <SelectTrigger id="startYear"><SelectValue /></SelectTrigger>
                            <SelectContent>{years.map(y => <SelectItem key={y} value={String(y)}>{y}</SelectItem>)}</SelectContent>
                        </Select>
                    </div>
                    <div className="w-full">
                        <Label htmlFor="endMonth">Mes Fin</Label>
                        <Select value={filters.endMonth} onValueChange={(value) => handleFilterChange('endMonth', value)}>
                            <SelectTrigger id="endMonth"><SelectValue /></SelectTrigger>
                            <SelectContent>{months.map(m => <SelectItem key={m.value} value={m.value}>{m.label}</SelectItem>)}</SelectContent>
                        </Select>
                    </div>
                    <div className="w-full">
                        <Label htmlFor="endYear">Año Fin</Label>
                        <Select value={filters.endYear} onValueChange={(value) => handleFilterChange('endYear', value)}>
                            <SelectTrigger id="endYear"><SelectValue /></SelectTrigger>
                            <SelectContent>{years.map(y => <SelectItem key={y} value={String(y)}>{y}</SelectItem>)}</SelectContent>
                        </Select>
                    </div>
                 </div>
                <div className="flex flex-col sm:flex-row gap-4">
                    <Button onClick={() => handleDownload('pdf')} className="w-full sm:w-auto">
                        <FileDown className="mr-2 h-4 w-4" />
                        Descargar como PDF
                    </Button>
                    <Button onClick={() => handleDownload('xls')} variant="secondary" className="w-full sm:w-auto">
                        <FileDown className="mr-2 h-4 w-4" />
                        Descargar como XLS
                    </Button>
                </div>
            </CardContent>
        </Card>
      )}


      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
          <CardHeader>
            <CardTitle>Préstamos Externos por Mes</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={{}} className="h-64 w-full">
              <BarChart data={chartData.monthlyLoans}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value) => value.split('-')[1]}/>
                <YAxis />
                <Tooltip content={<ChartTooltipContent />} />
                <Bar dataKey="loans" fill="hsl(var(--primary))" radius={4} name="Préstamos"/>
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
        
        <Card className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
          <CardHeader>
            <CardTitle>Usuarios Atendidos por Biblioteca</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={{}} className="h-64 w-full">
              <BarChart data={chartData.usersByLibrary} layout="vertical">
                <CartesianGrid horizontal={false} />
                <XAxis type="number" />
                <YAxis dataKey="library" type="category" tickLine={false} axisLine={false} tickMargin={8} width={80} />
                <Tooltip content={<ChartTooltipContent />} />
                <Legend />
                <Bar dataKey="users" name="Usuarios" fill="hsl(var(--chart-2))" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
          <CardHeader>
            <CardTitle>Tipos de Asesorías Realizadas</CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center">
            <ChartContainer config={{}} className="h-64 w-full max-w-sm">
                <PieChart>
                    <Tooltip content={<ChartTooltipContent />} />
                    <Pie data={chartData.advisoryAndCourses} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                        {chartData.advisoryAndCourses.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                    </Pie>
                    <Legend />
                </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>
        
        <Card className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
          <CardHeader>
            <CardTitle>Cursos Impartidos por Mes</CardTitle>
          </CardHeader>
          <CardContent>
          <ChartContainer config={{}} className="h-64 w-full">
              <LineChart data={chartData.coursesByMonth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" tickFormatter={(value) => value.split('-')[1]} />
                <YAxis />
                <Tooltip content={<ChartTooltipContent />} />
                <Legend />
                <Line type="monotone" dataKey="courses" name="Cursos" stroke="hsl(var(--chart-4))" strokeWidth={2} activeDot={{ r: 8 }} />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

    