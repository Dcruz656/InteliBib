
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  getAuth,
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useFirebaseApp, useFirestore, errorEmitter, FirestorePermissionError } from "@/firebase";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const formSchema = z.object({
  name: z.string().min(2, { message: "El nombre debe tener al menos 2 caracteres." }),
  emailUser: z.string().min(1, { message: "El usuario del correo es requerido." }),
  emailDomain: z.string({ required_error: "Por favor, selecciona un dominio." }),
  password: z
    .string()
    .min(6, { message: "La contraseña debe tener al menos 6 caracteres." }),
});

export default function CrearCuentaPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const app = useFirebaseApp();
  const firestore = useFirestore();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      emailUser: "",
      emailDomain: "@uacj.mx",
      password: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    const auth = getAuth(app);
    const email = `${values.emailUser}${values.emailDomain}`;

    try {
      // Step 1: Create the user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        values.password
      );
      
      // Step 2: Update the user's display name in Firebase Auth
      await updateProfile(userCredential.user, {
        displayName: values.name,
      });

      // Step 3: Create the user document in Firestore.
      if (firestore) {
        const userDocRef = doc(firestore, "users", userCredential.user.uid);
        const userPayload = {
            id: userCredential.user.uid,
            displayName: values.name,
            email: email,
            role: 'user', // Always assign 'user' role on signup.
            createdAt: serverTimestamp(),
            debtAmount: 0,
        };

        // Use a non-blocking write with error handling.
        setDoc(userDocRef, userPayload)
          .catch((error) => {
            console.error("Firestore document creation failed after signup:", error);
            // Emit a contextual error that can be caught by the global error handler
            const permissionError = new FirestorePermissionError({
              path: userDocRef.path,
              operation: 'create',
              requestResourceData: userPayload,
            });
            errorEmitter.emit('permission-error', permissionError);
            
            // Inform the user that profile setup failed but their account was created.
            toast({
              variant: "destructive",
              title: "Error de Perfil",
              description: "Tu cuenta de autenticación fue creada, pero no se pudo guardar tu perfil. Contacta al administrador.",
            });
          });
      }

      toast({
        title: "¡Cuenta creada!",
        description: `Tu cuenta ha sido creada exitosamente. Redirigiendo a tu perfil...`,
      });

      router.push("/mi-cuenta");

    } catch (error: any) {
        setIsSubmitting(false);
        toast({
          variant: "destructive",
          title: "Error al registrarse",
          description:
            error.code === "auth/email-already-in-use"
              ? "Este correo electrónico ya está en uso."
              : "Ocurrió un error en la autenticación. Por favor, inténtalo de nuevo.",
        });
    }
  };

  return (
    <div className="container mx-auto flex min-h-[calc(100vh-8rem)] max-w-lg items-center justify-center py-12">
      <Card className="w-full">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Crear una Cuenta</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre</FormLabel>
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
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contraseña</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder="********"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Creando cuenta..." : "Crear Cuenta"}
              </Button>
            </form>
          </Form>

          <p className="mt-6 text-center text-sm">
            ¿Ya tienes una cuenta?{" "}
            <Link href="/iniciar-sesion" className="font-semibold text-primary hover:underline">
              Inicia Sesión
            </Link>
          </p>
           <p className="mt-2 text-center text-sm">
            <Link href="/recuperar-contrasena" className="text-sm text-muted-foreground hover:text-primary">
              ¿Olvidaste tu contraseña?
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

    