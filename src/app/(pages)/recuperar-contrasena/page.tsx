
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { getAuth, sendPasswordResetEmail } from "firebase/auth";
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
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useFirebaseApp } from "@/firebase";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle } from "lucide-react";

const formSchema = z.object({
  emailUser: z.string().min(1, { message: "El usuario del correo es requerido." }),
  emailDomain: z.string({ required_error: "Por favor, selecciona un dominio." }),
});

export default function RecuperarContrasenaPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const app = useFirebaseApp();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      emailUser: "",
      emailDomain: "@uacj.mx",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    const auth = getAuth(app);
    const email = `${values.emailUser}${values.emailDomain}`;
    try {
      await sendPasswordResetEmail(auth, email);
      toast({
        title: "Correo enviado",
        description: "Se ha enviado un enlace para restablecer tu contraseña a tu correo.",
      });
      setIsSubmitted(true);
    } catch (error: any) {
      console.error("Password reset error:", error.code, error.message);
      toast({
        variant: "destructive",
        title: "Error",
        description: error.code === 'auth/user-not-found' 
          ? "No se encontró ninguna cuenta con este correo electrónico."
          : "Ocurrió un error al intentar enviar el correo. Por favor, inténtalo de nuevo.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
        <div className="container mx-auto flex min-h-[calc(100vh-8rem)] max-w-lg items-center justify-center py-12">
            <Card className="w-full">
                <CardHeader className="text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/50 mb-4">
                        <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
                    </div>
                    <CardTitle className="text-2xl">Revisa tu Correo</CardTitle>
                    <CardDescription>
                        Se ha enviado un enlace para restablecer tu contraseña a tu dirección de correo electrónico. Por favor, sigue las instrucciones en el correo para continuar.
                    </CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                    <Button asChild>
                        <Link href="/iniciar-sesion">Volver a Iniciar Sesión</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
  }


  return (
    <div className="container mx-auto flex min-h-[calc(100vh-8rem)] max-w-lg items-center justify-center py-12">
      <Card className="w-full">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Recuperar Contraseña</CardTitle>
          <CardDescription>
            Introduce tu correo electrónico institucional para recibir un enlace de restablecimiento.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
                          <Select onValueChange={field.onChange} value={field.value} defaultValue="@uacj.mx">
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
              
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Enviando correo..." : "Enviar Correo de Recuperación"}
              </Button>
            </form>
          </Form>
          
          <p className="mt-6 text-center text-sm">
            ¿Recordaste tu contraseña?{" "}
            <Link href="/iniciar-sesion" className="font-semibold text-primary hover:underline">
              Iniciar Sesión
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

    