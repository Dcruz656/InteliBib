
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useUser } from "@/firebase";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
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
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { es } from "date-fns/locale";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";


const appointmentSchema = z.object({
  name: z.string().min(2, { message: "El nombre es requerido." }),
  emailUser: z.string().min(1, { message: "El usuario del correo es requerido." }),
  emailDomain: z.string({ required_error: "Por favor, selecciona un dominio." }),
  topic: z.string().min(10, { message: "Por favor, describe el tema con al menos 10 caracteres." }),
  preferredDate: z.date({ required_error: "La fecha es requerida." }),
  preferredTime: z.string({ required_error: "La hora es requerida." }),
});

const timeSlots = Array.from({ length: 11 }, (_, i) => {
  const hour = i + 9;
  return `${hour.toString().padStart(2, "0")}:00`;
});

export function AppointmentForm({ advisorName }: { advisorName: string }) {
  const { toast } = useToast();
  const { user } = useUser();
  const [isOpen, setIsOpen] = useState(false);

  const form = useForm<z.infer<typeof appointmentSchema>>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      name: user?.displayName || "",
      emailUser: user?.email?.split('@')[0] || "",
      emailDomain: user?.email?.includes('@alumnos.uacj.mx') ? '@alumnos.uacj.mx' : '@uacj.mx',
      topic: "",
      preferredDate: undefined,
      preferredTime: undefined,
    },
  });

  const onSubmit = async (values: z.infer<typeof appointmentSchema>) => {
    // Aquí es donde normalmente enviarías los datos a un backend.
    // Por ahora, solo mostraremos una notificación.
    const fullEmail = `${values.emailUser}${values.emailDomain}`;
    console.log("Datos del formulario:", { name: values.name, email: fullEmail, topic: values.topic, preferredDate: values.preferredDate, preferredTime: values.preferredTime, advisor: advisorName });
    
    toast({
      title: "¡Cita Solicitada!",
      description: `Tu solicitud de cita con ${advisorName} ha sido enviada. Recibirás una confirmación por correo electrónico.`,
    });
    
    form.reset({
        name: user?.displayName || "",
        emailUser: user?.email?.split('@')[0] || "",
        emailDomain: user?.email?.includes('@alumnos.uacj.mx') ? '@alumnos.uacj.mx' : '@uacj.mx',
        topic: "",
        preferredDate: undefined,
        preferredTime: undefined,
    });
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="mt-4 w-full">
          <CalendarIcon className="mr-2 h-4 w-4" />
          Solicitar Cita
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Solicitar Cita con {advisorName}</DialogTitle>
          <DialogDescription>
            Completa el formulario para agendar una sesión de asesoría.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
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
              <FormLabel>Email</FormLabel>
              <div className="flex gap-2">
                <div className="flex-grow">
                  <FormField
                    control={form.control}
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
                    control={form.control}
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
                {form.formState.errors.emailUser?.message || form.formState.errors.emailDomain?.message}
              </FormMessage>
            </FormItem>

            <FormField
              control={form.control}
              name="topic"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tema de Asesoría</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe brevemente sobre qué necesitas asesoría..."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex gap-4">
              <FormField
                control={form.control}
                name="preferredDate"
                render={({ field }) => (
                  <FormItem className="flex flex-col flex-1">
                    <FormLabel>Fecha Preferida</FormLabel>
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
                            date < new Date(new Date().setHours(0, 0, 0, 0))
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
                control={form.control}
                name="preferredTime"
                render={({ field }) => (
                  <FormItem className="flex flex-col flex-1">
                    <FormLabel>Hora Preferida</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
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
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="secondary">
                  Cancelar
                </Button>
              </DialogClose>
              <Button type="submit">Enviar Solicitud</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
