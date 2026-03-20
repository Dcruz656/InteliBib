
"use client";

import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Loader, Search, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useUser } from "@/firebase";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { es } from "date-fns/locale";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { LIBRARY_BRANCHES } from "@/lib/constants";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const searchSchema = z.object({
  library: z.string({ required_error: "Por favor, selecciona una biblioteca." }),
  reservationDate: z.date({ required_error: "La fecha es requerida." }),
  reservationTime: z.string({ required_error: "La hora es requerida." }),
});

type SearchFormValues = z.infer<typeof searchSchema>;

const bookingSchema = z.object({
  name: z.string().min(2, "El nombre es requerido."),
  emailUser: z.string().min(1, { message: "El usuario del correo es requerido." }),
  emailDomain: z.string({ required_error: "Por favor, selecciona un dominio." }),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

const timeSlots = Array.from({ length: 14 }, (_, i) => {
  const hour = i + 7;
  return `${hour.toString().padStart(2, "0")}:00`;
});

const availableLibraries = LIBRARY_BRANCHES.filter(
  (branch) =>
    !branch.name.includes("Hospital") &&
    !branch.name.includes("Colecciones Especiales")
);

interface StudyRoom {
  id: string;
  name: string;
  capacity: number;
}

const dummyResults: StudyRoom[] = [
  { id: "C101", name: "Cubículo 101", capacity: 6 },
  { id: "C102", name: "Cubículo 102", capacity: 8 },
  { id: "C205", name: "Cubículo 205", capacity: 4 },
];

export function StudyRoomForm() {
  const { toast } = useToast();
  const { user } = useUser();
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<StudyRoom[] | null>(null);
  const [searchCriteria, setSearchCriteria] =
    useState<SearchFormValues | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<StudyRoom | null>(null);
  const [isBookingDialogOpen, setIsBookingDialogOpen] = useState(false);

  const searchForm = useForm<SearchFormValues>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      library: undefined,
      reservationDate: new Date(),
      reservationTime: undefined,
    },
  });

  const bookingForm = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: user?.displayName || "",
      emailUser: user?.email?.split('@')[0] || "",
      emailDomain: user?.email?.includes('@alumnos.uacj.mx') ? '@alumnos.uacj.mx' : '@uacj.mx',
    },
  });

  const handleSearch: SubmitHandler<SearchFormValues> = async (values) => {
    setIsSearching(true);
    setSearchResults(null);
    setSearchCriteria(values);
    console.log("Buscando disponibilidad con:", values);

    // Simular una llamada a API
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Devolver resultados de ejemplo
    setSearchResults(dummyResults);
    setIsSearching(false);
  };

  const handleOpenBookingDialog = (room: StudyRoom) => {
    setSelectedRoom(room);
    bookingForm.reset({
      name: user?.displayName || "",
      emailUser: user?.email?.split('@')[0] || "",
      emailDomain: user?.email?.includes('@alumnos.uacj.mx') ? '@alumnos.uacj.mx' : '@uacj.mx',
    });
    setIsBookingDialogOpen(true);
  };

  const handleBookingSubmit: SubmitHandler<BookingFormValues> = async (
    bookingValues
  ) => {
    const fullEmail = `${bookingValues.emailUser}${bookingValues.emailDomain}`;
    console.log("Reservando:", selectedRoom, "con criterios:", searchCriteria, "y datos de usuario:", { name: bookingValues.name, email: fullEmail });
    toast({
      title: "¡Cubículo Apartado!",
      description: `Has reservado el ${
        selectedRoom?.name
      } en ${searchCriteria?.library} para el ${
        searchCriteria?.reservationDate &&
        format(searchCriteria.reservationDate, "PPP", { locale: es })
      } a las ${searchCriteria?.reservationTime}. Se ha enviado una confirmación a ${fullEmail}.`,
    });
    // Resetear la búsqueda
    setSearchResults(null);
    searchForm.reset();
    setIsBookingDialogOpen(false);
    setSelectedRoom(null);
  };

  return (
    <div>
      <Form {...searchForm}>
        <form
          onSubmit={searchForm.handleSubmit(handleSearch)}
          className="space-y-4"
        >
          <FormField
            control={searchForm.control}
            name="library"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Biblioteca</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona una biblioteca" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {availableLibraries.map((branch) => (
                      <SelectItem key={branch.name} value={branch.name}>
                        {branch.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex flex-col gap-4 sm:flex-row">
            <FormField
              control={searchForm.control}
              name="reservationDate"
              render={({ field }) => (
                <FormItem className="flex flex-1 flex-col">
                  <FormLabel>Fecha de Reservación</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? (
                            format(field.value, "PPP", { locale: es })
                          ) : (
                            <span>Elige una fecha</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) =>
                          date < new Date(new Date().setHours(0, 0, 0, 0)) ||
                          date.getDay() === 0
                        }
                        initialFocus
                        locale={es}
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={searchForm.control}
              name="reservationTime"
              render={({ field }) => (
                <FormItem className="flex flex-1 flex-col">
                  <FormLabel>Hora de Inicio</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Elige una hora" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {timeSlots.map((time) => (
                        <SelectItem key={time} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <Button type="submit" className="w-full" disabled={isSearching}>
            {isSearching ? (
              <>
                <Loader className="mr-2 h-4 w-4 animate-spin" />
                Buscando...
              </>
            ) : (
              <>
                <Search className="mr-2 h-4 w-4" />
                Buscar Disponibilidad
              </>
            )}
          </Button>
        </form>
      </Form>
      <div className="mt-6 space-y-4">
        {isSearching && (
          <div className="flex flex-col items-center justify-center text-muted-foreground">
            <Loader className="h-8 w-8 animate-spin" />
            <p className="mt-2 text-sm">Buscando cubículos disponibles...</p>
          </div>
        )}
        {searchResults && searchCriteria && (
          <div>
            {searchResults.length > 0 ? (
              <div className="space-y-3">
                <h3 className="text-center font-semibold">
                  Resultados de la Búsqueda
                </h3>
                {searchResults.map((room) => (
                  <Card key={room.id}>
                    <CardContent className="flex items-center justify-between p-4">
                      <div>
                        <p className="font-medium">{room.name}</p>
                        <p className="text-sm text-muted-foreground">
                          Capacidad: {room.capacity} personas
                        </p>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => handleOpenBookingDialog(room)}
                      >
                        Solicitar Apartado
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Alert>
                <Info className="h-4 w-4" />
                <AlertTitle>Sin Disponibilidad</AlertTitle>
                <AlertDescription>
                  No se encontraron cubículos disponibles para la fecha y hora
                  seleccionadas. Por favor, intenta con otro horario.
                </AlertDescription>
              </Alert>
            )}
          </div>
        )}
      </div>

      <Dialog open={isBookingDialogOpen} onOpenChange={setIsBookingDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Confirmar Apartado</DialogTitle>
            <DialogDescription>
              Confirma tus datos para apartar el{" "}
              <strong>{selectedRoom?.name}</strong>.
            </DialogDescription>
          </DialogHeader>
          <Form {...bookingForm}>
            <form
              onSubmit={bookingForm.handleSubmit(handleBookingSubmit)}
              className="space-y-4"
            >
              <FormField
                control={bookingForm.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre Completo</FormLabel>
                    <FormControl>
                      <Input placeholder="Tu nombre" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormItem>
              <FormLabel>Email Institucional</FormLabel>
              <div className="flex gap-2">
                <div className="flex-grow">
                  <FormField
                    control={bookingForm.control}
                    name="emailUser"
                    render={({ field }) => (
                      <FormItem className="w-full">
                        <FormControl>
                          <Input placeholder="tu-usuario" {...field} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>
                <div className="w-[200px]">
                  <FormField
                    control={bookingForm.control}
                    name="emailDomain"
                    render={({ field }) => (
                      <FormItem>
                        <Select onValueChange={field.onChange} value={field.value} defaultValue={field.value || "@uacj.mx"}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Selecciona dominio" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="@uacj.mx">@uacj.mx</SelectItem>
                            <SelectItem value="@alumnos.uacj.mx">@alumnos.uacj.mx</SelectItem>
                          </SelectContent>
                        </Select>
                      </FormItem>
                    )}
                  />
                </div>
              </div>
              <FormMessage>
                {bookingForm.formState.errors.emailUser?.message || bookingForm.formState.errors.emailDomain?.message}
              </FormMessage>
            </FormItem>
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button" variant="secondary">
                    Cancelar
                  </Button>
                </DialogClose>
                <Button type="submit">Confirmar Apartado</Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
