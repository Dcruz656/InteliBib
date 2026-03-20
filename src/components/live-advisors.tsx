
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { MessageSquare, Video } from "lucide-react";
import { ADVISORS_DATA } from "@/lib/advisors";
import { PlaceHolderImages } from "@/lib/placeholder-images";

// Dummy data for online status
const onlineAdvisors = [
    ADVISORS_DATA[0].name,
    ADVISORS_DATA[2].name,
    ADVISORS_DATA[4].name,
];

export function LiveAdvisors() {
    const advisorsToShow = ADVISORS_DATA.filter(a => onlineAdvisors.includes(a.name)).slice(0, 2);

    return (
        <Card className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
            <CardHeader className="text-center">
                <CardTitle>Asesores en Línea</CardTitle>
                <CardDescription>Contacta a un experto para recibir ayuda al instante.</CardDescription>
            </CardHeader>
            <CardContent>
                {advisorsToShow.length > 0 ? (
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {advisorsToShow.map(advisor => {
                            const advisorImage = PlaceHolderImages.find(
                                (img) => img.id === advisor.imageId
                              );
                            return (
                                <li key={advisor.name} className="flex flex-col items-center justify-between gap-4 p-4 rounded-lg border hover:bg-accent text-center sm:flex-row sm:text-left">
                                    <div className="flex flex-col items-center gap-3 sm:flex-row">
                                        <div className="relative">
                                            <Avatar className="h-16 w-16">
                                                {advisorImage && <AvatarImage src={advisorImage.imageUrl} alt={advisor.name} />}
                                                <AvatarFallback>{advisor.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <div className="absolute bottom-0 right-0 h-4 w-4 rounded-full bg-green-500 border-2 border-background"></div>
                                        </div>
                                        <div>
                                            <p className="font-semibold">{advisor.name}</p>
                                            <p className="text-sm text-muted-foreground">{advisor.library}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button variant="outline" size="icon">
                                            <MessageSquare className="h-5 w-5 text-primary" />
                                            <span className="sr-only">Iniciar chat</span>
                                        </Button>
                                        <Button variant="outline" size="icon">
                                            <Video className="h-5 w-5 text-primary" />
                                            <span className="sr-only">Iniciar videollamada</span>
                                        </Button>
                                    </div>
                                </li>
                            )
                        })}
                    </ul>
                ) : (
                    <p className="text-sm text-muted-foreground text-center">No hay asesores en línea en este momento.</p>
                )}
            </CardContent>
        </Card>
    );
}
