
"use client";

import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader, FileUp } from "lucide-react";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DialogFooter, DialogClose } from "@/components/ui/dialog";

const scholarshipSchema = z.object({
  name: z.string().min(2, "El nombre es requerido."),
  studentId: z.string().min(1, "La matrícula es requerida."),
  emailUser: z.string().min(1, "El usuario del correo es requerido."),
  emailDomain: z.string({ required_error: "Por favor, selecciona un dominio." }),
  period: z.string({ required_error: "Por favor, selecciona un período." }),
  documents: z.any().refine(files => files?.length > 0, "Debes subir al menos un archivo."),
});

type ScholarshipFormValues = z.infer<typeof scholarshipSchema>;

interface ScholarshipFormProps {
  vacancyTitle: string;
  library: string;
  onFormSubmit: () => void;
}

export function ScholarshipForm({ vacancyTitle, library, onFormSubmit }: ScholarshipFormProps) {
  const { toast } = useToast();
  const { user } = useUser();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fileName, setFileName] = useState("");

  const form = useForm<ScholarshipFormValues>({
    resolver: zodResolver(scholarshipSchema),
    defaultValues: {
      name: user?.displayName || "",
      studentId: "",
      emailUser: user?.email?.split('@')[0] || "",
      emailDomain: user?.email?.includes('@alumnos.uacj.mx') ? '@alumnos.uacj.mx' : '@uacj.mx',
      period: undefined,
    },
  });

  const onSubmit: SubmitHandler<ScholarshipFormValues> = async (values) => {
    setIsSubmitting(true);
    const fullEmail = `${values.emailUser}${values.emailDomain}`;
    console.log("Enviando solicitud de beca:", { ...values, vacancy: vacancyTitle, library, email: fullEmail });

    // Simular carga de archivos y envío de formulario
    await new Promise(resolve => setTimeout(resolve, 2000));

    toast({
      title: "¡Solicitud Enviada!",
      description: `Tu solicitud para la vacante "${vacancyTitle}" ha sido recibida.`,
    });

    form.reset();
    setFileName("");
    onFormSubmit();
    setIsSubmitting(false);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="rounded-md border bg-muted p-4 text-center">
            <p className="font-semibold">{vacancyTitle}</p>
            <p className="text-sm text-muted-foreground">{library}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
            <FormField
            control={form.control}
            name="studentId"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Matrícula</FormLabel>
                <FormControl>
                    <Input placeholder="Ej. 123456" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>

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
                    <Select onValueChange={field.onChange} value={field.value} defaultValue={field.value || "@alumnos.uacj.mx"}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Dominio" />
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
          name="period"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Período de la Beca</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona el período" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Enero - Junio">Enero - Junio</SelectItem>
                  <SelectItem value="Agosto - Diciembre">Agosto - Diciembre</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
            control={form.control}
            name="documents"
            render={({ field: { onChange, value, ...rest } }) => (
                <FormItem>
                    <FormLabel>Cargar Documentos</FormLabel>
                    <FormControl>
                        <Button asChild variant="outline" className="w-full">
                            <label htmlFor="documents-upload" className="cursor-pointer">
                                <FileUp className="mr-2 h-4 w-4" />
                                {fileName || "Seleccionar archivos (PDF, DOCX)"}
                                <Input 
                                    id="documents-upload" 
                                    type="file" 
                                    className="sr-only" 
                                    accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                                    multiple
                                    onChange={(e) => {
                                        const files = e.target.files;
                                        if (files && files.length > 0) {
                                            setFileName(`${files.length} archivo(s) seleccionado(s)`);
                                            onChange(files);
                                        }
                                    }}
                                    {...rest}
                                />
                            </label>
                        </Button>
                    </FormControl>
                    <FormMessage />
                    <p className="text-xs text-muted-foreground pt-1">
                        Sube tu kardex, horario y una breve carta de motivos en un solo archivo o varios.
                    </p>
                </FormItem>
            )}
        />

        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary">
              Cancelar
            </Button>
          </DialogClose>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : "Enviar Solicitud"}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}

