
"use client";

import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Loader } from "lucide-react";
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
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { es } from "date-fns/locale";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { INNOVATION_SERVICES } from "@/lib/constants";

const requestSchema = z.object({
  requesterName: z.string().min(2, "El nombre es requerido."),
  emailUser: z.string().min(1, "El usuario del correo es requerido."),
  emailDomain: z.string({ required_error: "Por favor, selecciona un dominio." }),
  course: z.string({ required_error: "Por favor, selecciona un curso." }),
  proposedDate: z.date({ required_error: "La fecha es requerida." }),
  proposedTime: z.string({ required_error: "La hora es requerida." }),
  numberOfStudents: z.string().min(1, "El número de alumnos es requerido."),
  subject: z.string().min(2, "La materia es requerida."),
  comments: z.string().optional(),
});

type RequestFormValues = z.infer<typeof requestSchema>;

const timeSlots = Array.from({ length: 11 }, (_, i) => {
    const hour = i + 9;
    return `${hour.toString().padStart(2, "0")}:00`;
});

const workshopsService = INNOVATION_SERVICES.find(
    (service) => service.id === "tech-workshops"
);

export function CourseRequestForm() {
  const { toast } = useToast();
  const { user } = useUser();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<RequestFormValues>({
    resolver: zodResolver(requestSchema),
    defaultValues: {
      requesterName: user?.displayName || "",
      emailUser: user?.email?.split('@')[0] || "",
      emailDomain: user?.email?.includes('@alumnos.uacj.mx') ? '@alumnos.uacj.mx' : '@uacj.mx',
      course: undefined,
      proposedDate: new Date(),
      proposedTime: undefined,
      numberOfStudents: "",
      subject: "",
      comments: "",
    },
  });

  const onSubmit: SubmitHandler<RequestFormValues> = async (values) => {
    setIsSubmitting(true);
    const fullEmail = `${values.emailUser}${values.emailDomain}`;
    console.log("Enviando solicitud de curso:", {...values, email: fullEmail});
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: "¡Solicitud Enviada!",
      description: `Tu solicitud para el curso "${values.course}" ha sido recibida. Nos pondremos en contacto contigo.`,
    });
    
    form.reset();
    setIsSubmitting(false);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="requesterName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nombre del Docente</FormLabel>
              <FormControl>
                <Input placeholder="Tu nombre completo" {...field} />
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
          name="course"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Curso Solicitado</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona un curso" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {workshopsService?.courses?.map((course) => (
                    <SelectItem key={course.id} value={course.title}>
                      {course.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
                control={form.control}
                name="proposedDate"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Fecha Propuesta</FormLabel>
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
                            date.getDay() === 0 ||
                            date.getDay() === 6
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
                name="proposedTime"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Hora Propuesta</FormLabel>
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
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
            control={form.control}
            name="numberOfStudents"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Número de Alumnos</FormLabel>
                <FormControl>
                    <Input type="number" placeholder="Ej. 30" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="subject"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Materia</FormLabel>
                <FormControl>
                    <Input placeholder="Ej. Metodología de la Investigación" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>

        <FormField
          control={form.control}
          name="comments"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Comentarios Adicionales</FormLabel>
              <FormControl>
                <Textarea placeholder="Indica cualquier necesidad o comentario adicional (opcional)." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader className="mr-2 h-4 w-4 animate-spin" />
              Enviando...
            </>
          ) : (
            "Enviar Solicitud de Curso"
          )}
        </Button>
      </form>
    </Form>
  );
}
