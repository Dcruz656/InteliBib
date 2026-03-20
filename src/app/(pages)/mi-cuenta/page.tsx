
'use client';

import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
  } from "@/components/ui/dialog";
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { User, Book, History, Loader, Shield, Users, Trash2, Search, CreditCard, FileCheck, AlertTriangle, FileUp, Pencil, Download, BadgeCheck, BadgeX, Hourglass, Eye, DollarSign, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useUser, useAuth, useFirestore, useCollection, useMemoFirebase, useDoc } from '@/firebase';
import { signOut } from 'firebase/auth';
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { LIBRARY_BRANCHES, SCHOLARSHIP_VACANCIES } from '@/lib/constants';
import { collection, addDoc, serverTimestamp, query, where, doc, writeBatch } from 'firebase/firestore';
import { deleteUser, updateUserRoleByEmail, clearUserDebt, clearAllDebts } from '@/actions/user';
import { generateCertificatePDF } from '@/lib/pdf-generator';
import type { CertificateOfNoDebt } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Separator } from '@/components/ui/separator';
import { STAT_CATEGORIES, type StatCategory } from '@/lib/stat-categories';
import { ScholarshipForm } from '@/components/scholarship-form';


type UserRole = 'user' | 'bibliotecario' | 'superadmin';

const currentLoans = [
    { title: 'Inteligencia Artificial: Un Enfoque Moderno', loanDate: '15/05/2024', dueDate: '30/05/2024' },
    { title: 'El Universo en una Cáscara de Nuez', loanDate: '20/05/2024', dueDate: '04/06/2024' },
];

const loanHistory = [
    { title: 'Breve historia del tiempo', returnDate: '10/05/2024' },
    { title: 'La estructura de las revoluciones científicas', returnDate: '01/04/2024' },
    { title: 'Sapiens: De animales a dioses', returnDate: '15/03/2024' },
];

const studyRoomBookings = [
    { room: 'Cubículo 101', library: 'Biblioteca Central (BCCM)', user: 'Ana Gómez', email: 'agomez@uacj.mx', dateTime: '2024-08-15 10:00' },
    { room: 'Cubículo 205', library: 'Biblioteca Otto Campbell (BOC)', user: 'Luis Torres', email: 'ltorres@uacj.mx', dateTime: '2024-08-15 14:00' },
    { room: 'Cubículo 102', library: 'Biblioteca Central (BCCM)', user: 'Sofía Castro', email: 'scastro@alumnos.uacj.mx', dateTime: '2024-08-16 09:00' },
    { room: 'Sala B', library: 'Biblioteca de Biomédicas (BIO)', user: 'Jorge Nunez', email: 'jnunez@uacj.mx', dateTime: '2024-08-17 11:00' },
];

const StatusBadge = ({ status }: { status: CertificateOfNoDebt['status'] }) => {
  switch (status) {
    case 'approved':
      return <Badge variant="default" className='bg-green-600'><BadgeCheck className="mr-1 h-3 w-3" /> Aprobado</Badge>;
    case 'rejected':
      return <Badge variant="destructive"><BadgeX className="mr-1 h-3 w-3" /> Rechazado</Badge>;
    default:
      return <Badge variant="secondary"><Hourglass className="mr-1 h-3 w-3" /> Pendiente</Badge>;
  }
};


export default function MiCuentaPage() {
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [roleManagementEmail, setRoleManagementEmail] = useState('');
  const [roleManagementRole, setRoleManagementRole] = useState<UserRole>('user');
  const [isScholarshipFormOpen, setIsScholarshipFormOpen] = useState(false);

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);
  const { data: userData, isLoading: isUserDataLoading } = useDoc(userDocRef);

  const role: UserRole = userData?.role || 'user';
  const isBibliotecarioOrSuperAdmin = role === 'bibliotecario' || role === 'superadmin';
  const isSuperAdmin = role === 'superadmin';
  const isUserRole = role === 'user';

  const [certificateFilter, setCertificateFilter] = useState<CertificateOfNoDebt['status'] | 'all'>('all');
  
  const usersQuery = useMemoFirebase(() => {
    if (!isUserLoading && isBibliotecarioOrSuperAdmin) {
      return collection(firestore, 'users');
    }
    return null;
  }, [firestore, isUserLoading, isBibliotecarioOrSuperAdmin]);

  const { data: usersData, setData: setUsersData } = useCollection(usersQuery);
  const debtorUsers = useMemo(() => usersData?.filter(u => (u as any).debtAmount > 0) || [], [usersData]);
  
  const userCertificatesQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore, `users/${user.uid}/certificates`));
  }, [firestore, user]);
  const { data: userCertificates } = useCollection<CertificateOfNoDebt>(userCertificatesQuery);

  const allCertificatesQuery = useMemoFirebase(() => {
    if (!isUserLoading && isBibliotecarioOrSuperAdmin) {
      let q = query(collection(firestore, 'certificates'));
      if (certificateFilter !== 'all') {
          q = query(q, where('status', '==', certificateFilter));
      }
      return q;
    }
    return null;
  }, [firestore, isUserLoading, isBibliotecarioOrSuperAdmin, certificateFilter]);

  const { data: allCertificates, setData: setAllCertificates, isLoading: areCertificatesLoading } = useCollection<CertificateOfNoDebt>(allCertificatesQuery);

  const startYear = 2020;
  const endYear = 2030;
  const years = Array.from({ length: endYear - startYear + 1 }, (_, i) => endYear - i);
  const months = [
    { value: 1, label: 'Enero' }, { value: 2, label: 'Febrero' }, { value: 3, label: 'Marzo' }, 
    { value: 4, label: 'Abril' }, { value: 5, label: 'Mayo' }, { value: 6, label: 'Junio' },
    { value: 7, label: 'Julio' }, { value: 8, label: 'Agosto' }, { value: 9, label: 'Septiembre' },
    { value: 10, label: 'Octubre' }, { value: 11, label: 'Noviembre' }, { value: 12, label: 'Diciembre' }
  ];

  const initialStatsState = {
    library: '',
    month: '',
    year: '',
    ...STAT_CATEGORIES.reduce((acc, cat) => ({ ...acc, [cat.id]: '' }), {})
  };
  const [stats, setStats] = useState(initialStatsState);


  const handleUpdateCertificate = async (certificate: CertificateOfNoDebt, newStatus: 'approved' | 'rejected') => {
    if (!user || !isBibliotecarioOrSuperAdmin || !allCertificates || !firestore) return;
  
    try {
        const batch = writeBatch(firestore);
        
        const payload: Partial<CertificateOfNoDebt> = {
            status: newStatus,
            authorizedById: user.uid,
            authorizedByName: user.displayName || "Admin",
            downloadEnabled: newStatus === 'approved',
            issueDate: newStatus === 'approved' ? new Date().toISOString() : undefined,
        };

        const rootCertRef = doc(firestore, 'certificates', certificate.id);
        batch.update(rootCertRef, payload);

        const userCertRef = doc(firestore, `users/${certificate.userId}/certificates`, certificate.id);
        batch.update(userCertRef, payload);

        await batch.commit();

        setAllCertificates(allCertificates.map(c => 
            c.id === certificate.id ? { ...c, ...payload } as CertificateOfNoDebt : c
        ));

        toast({ title: 'Éxito', description: 'El estado de la constancia ha sido actualizado.' });
    } catch (error) {
        console.error("Error updating certificate:", error);
        toast({ variant: 'destructive', title: 'Error', description: 'No se pudo actualizar la constancia. Revisa los permisos.' });
    }
  };


  const handleDeleteUser = async (userIdToDelete: string) => {
    try {
      await deleteUser(userIdToDelete);
      if (usersData) {
        setUsersData(usersData.filter(u => u.id !== userIdToDelete));
      }
      toast({
        title: "Usuario eliminado",
        description: "El usuario ha sido eliminado correctamente.",
      });
    } catch (error) {
      console.error("Error deleting user:", error);
      toast({
        variant: "destructive",
        title: "Error al eliminar",
        description: "No se pudo eliminar el usuario. Inténtalo de nuevo.",
      });
    }
  };


  const handleStatsChange = (id: string, value: string) => {
    setStats(prev => ({ ...prev, [id]: value }));
  };

  const handleStatsSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!firestore) {
        toast({
            variant: "destructive",
            title: "Error de conexión",
            description: "No se pudo conectar a la base de datos.",
        });
        return;
    }

    const requiredFields = ['library', 'month', 'year', ...STAT_CATEGORIES.map(c => c.id)];
    const missingField = requiredFields.find(field => !stats[field as keyof typeof stats]);

    if (missingField) {
        toast({
            variant: "destructive",
            title: "Campos incompletos",
            description: "Por favor, completa todos los campos del formulario.",
        });
        return;
    }

    try {
        const statsPayload: { [key: string]: any } = {
            library: stats.library,
            month: parseInt(stats.month, 10),
            year: parseInt(stats.year, 10),
            createdAt: serverTimestamp(),
        };

        STAT_CATEGORIES.forEach(cat => {
            statsPayload[cat.id] = parseInt(stats[cat.id as keyof typeof stats], 10);
        });

        await addDoc(collection(firestore, 'monthlyStats'), statsPayload);
        
        toast({
            title: "Estadísticas Guardadas",
            description: "Los datos se han guardado correctamente.",
        });
        setStats(initialStatsState);
    } catch (error) {
        console.error("Error writing document: ", error);
        toast({
            variant: "destructive",
            title: "Error al guardar",
            description: "No se pudieron guardar las estadísticas. Inténtalo de nuevo.",
        });
    }
  };
  
  const handleRoleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!roleManagementEmail) {
        toast({ variant: 'destructive', title: 'Error', description: 'Por favor, introduce un correo electrónico.' });
        return;
    }
    try {
        const result = await updateUserRoleByEmail(roleManagementEmail, roleManagementRole);
        if (result.success) {
            toast({ title: 'Éxito', description: `El rol para ${roleManagementEmail} ha sido actualizado a ${roleManagementRole}.` });
            if (usersData) {
                setUsersData(usersData.map(u => u.email === roleManagementEmail ? { ...u, role: roleManagementRole } : u));
            }
        } else {
            throw new Error(result.error ?? 'Unkown error');
        }
    } catch (error: any) {
        toast({ variant: 'destructive', title: 'Error al actualizar rol', description: error.message });
    }
};

 const handleClearDebt = async (userIdToClear: string) => {
    if (!isSuperAdmin || !usersData) return;
    try {
      const result = await clearUserDebt(userIdToClear);
      if (result.success) {
        toast({ title: 'Éxito', description: 'El adeudo del usuario ha sido saldado.' });
        setUsersData(usersData.map(u => u.id === userIdToClear ? { ...u, debtAmount: 0 } : u));
      } else {
        throw new Error(result.error ?? 'Unknown error');
      }
    } catch (error: any) {
      toast({ variant: 'destructive', title: 'Error', description: error.message || 'No se pudo saldar el adeudo.' });
    }
  };

  const handleClearAllDebts = async () => {
    if (!isSuperAdmin || !usersData) return;
    try {
      const result = await clearAllDebts();
      if (result.success) {
        toast({ title: 'Éxito', description: 'Todos los adeudos han sido saldados.' });
        setUsersData(usersData.map(u => ({ ...u, debtAmount: 0 })));
      } else {
        throw new Error(result.error ?? 'Unknown error');
      }
    } catch (error: any) {
      toast({ variant: 'destructive', title: 'Error', description: error.message || 'No se pudieron saldar todos los adeudos.' });
    }
  };


  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/iniciar-sesion');
    }
  }, [user, isUserLoading, router]);

  const handleLogout = async () => {
    if (auth) {
      await signOut(auth);
      router.push('/');
    }
  };

  const handleRequestCertificate = async () => {
    if (!user || !firestore) {
      toast({ variant: 'destructive', title: 'Error', description: 'Usuario no autenticado o base de datos no disponible.' });
      return;
    }
  
    try {
      const batch = writeBatch(firestore);
  
      const userCertRef = doc(collection(firestore, `users/${user.uid}/certificates`));
      
      const rootCertRef = doc(firestore, 'certificates', userCertRef.id);
  
      const newCertificate: Omit<CertificateOfNoDebt, 'id'> = {
        userId: user.uid,
        userName: user.displayName || 'N/A',
        userEmail: user.email || 'N/A',
        requestDate: new Date().toISOString(),
        status: 'pending',
        downloadEnabled: false,
      };
      
      batch.set(userCertRef, newCertificate);
      batch.set(rootCertRef, newCertificate);
  
      await batch.commit();
  
      toast({
        title: "Solicitud Recibida",
        description: "Tu solicitud de constancia ha sido enviada. Podrás descargarla una vez que sea aprobada."
      });
    } catch (error) {
      console.error("Error requesting certificate:", error);
      toast({ variant: 'destructive', title: "Error", description: "No se pudo procesar tu solicitud." });
    }
  };

  const handleDownloadCertificate = (certificate: CertificateOfNoDebt) => {
    if (!user) return;
    if (!certificate.issueDate || !certificate.authorizedByName) {
      toast({ variant: 'destructive', title: 'Error', description: 'Faltan datos en la constancia para generar el PDF.' });
      return;
    }
    generateCertificatePDF({
        userName: certificate.userName,
        userEmail: certificate.userEmail,
        issueDate: certificate.issueDate,
        authorizedByName: certificate.authorizedByName,
    });
  }
  
  const handlePreviewCertificate = (certificate: CertificateOfNoDebt) => {
    if (!user) return;
    generateCertificatePDF({
      userName: certificate.userName,
      userEmail: certificate.userEmail,
      issueDate: new Date().toISOString(), 
      authorizedByName: user.displayName || 'Admin Preview',
    });
  };

  const image = PlaceHolderImages.find((img) => img.id === '5');

  if (isUserLoading || isUserDataLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader className="h-16 w-16 animate-spin" />
      </div>
    );
  }
  
  const gridCols = isUserRole ? "grid-cols-2" : "grid-cols-4";

  return (
    <div className="container mx-auto max-w-7xl py-12 px-4 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          Mi Cuenta
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Gestiona tu perfil, mira tu historial y obtén recomendaciones
          personalizadas.
        </p>
      </div>
      <Tabs defaultValue="profile" className="w-full">
        <TabsList className={`grid w-full ${gridCols}`}>
          <TabsTrigger value="profile">Perfil</TabsTrigger>
          <TabsTrigger value="loans">Préstamos</TabsTrigger>
          {isBibliotecarioOrSuperAdmin && (
            <TabsTrigger value="stats">Capturar Estadísticas</TabsTrigger>
          )}
          {isSuperAdmin && (
            <TabsTrigger value="admin">Administración</TabsTrigger>
          )}
        </TabsList>
        <TabsContent value="profile" className="mt-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="space-y-8 lg:col-span-1">
              <Card className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-6 w-6 text-primary" /> Perfil de Usuario
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {image && (
                    <div className="relative mb-4 h-48 w-full">
                      <Image
                        src={image.imageUrl}
                        alt={image.description}
                        fill
                        className="rounded-md object-cover"
                        data-ai-hint={image.imageHint}
                      />
                    </div>
                  )}
                  <p>
                    <strong>Nombre:</strong> {user?.displayName}
                  </p>
                  <p>
                    <strong>Email:</strong> {user?.email}
                  </p>
                  <p>
                    <strong>Miembro Desde:</strong>{' '}
                    {user?.metadata.creationTime ? new Date(
                      user.metadata.creationTime!
                    ).toLocaleDateString('es-ES') : 'N/A'}
                  </p>
                  <p>
                    <strong>Rol:</strong> {role}
                  </p>
                  <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-4 space-y-3">
                      {(userData as any)?.debtAmount > 0 ? (
                        <>
                          <p className="font-semibold">
                              <strong>Adeudo:</strong> <span className="text-destructive">${((userData as any).debtAmount || 0).toFixed(2)} M.N.</span>
                          </p>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button className="w-full">
                                <CreditCard className="mr-2 h-4 w-4" />
                                Pagar en Línea
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Pago en Línea</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Estás a punto de pagar un adeudo de ${((userData as any).debtAmount || 0).toFixed(2)} M.N. Por favor, introduce los datos de tu tarjeta.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <div className="space-y-4">
                                <div className="space-y-2">
                                  <Label htmlFor="card-holder">Nombre del titular</Label>
                                  <Input id="card-holder" placeholder="Juan Pérez" />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="card-number">Número de tarjeta</Label>
                                  <Input id="card-number" placeholder="**** **** **** 1234" />
                                </div>
                                <div className="grid grid-cols-3 gap-4">
                                  <div className="space-y-2">
                                    <Label htmlFor="expiry-month">Mes</Label>
                                    <Input id="expiry-month" placeholder="MM" />
                                  </div>
                                  <div className="space-y-2">
                                    <Label htmlFor="expiry-year">Año</Label>
                                    <Input id="expiry-year" placeholder="AA" />
                                  </div>
                                  <div className="space-y-2">
                                    <Label htmlFor="cvc">CVC</Label>
                                    <Input id="cvc" placeholder="123" />
                                  </div>
                                </div>
                              </div>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                <AlertDialogAction>Pagar ${((userData as any).debtAmount || 0).toFixed(2)}</AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </>
                      ) : (
                        <p className="font-semibold text-green-600">No tienes adeudos pendientes.</p>
                      )}
                    </div>
                  
                  <Separator />

                   <Card>
                        <CardHeader>
                            <CardTitle className="text-xl">Trámites Administrativos</CardTitle>
                        </CardHeader>
                        <CardContent className='space-y-4'>
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button className="w-full" variant="secondary" disabled={!!(userData as any)?.debtAmount && (userData as any).debtAmount > 0}>
                                  <FileCheck className="mr-2 h-4 w-4" />
                                  Solicitar Constancia de No Adeudo
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle className="flex items-center gap-2">
                                    <AlertTriangle className="h-6 w-6 text-destructive" />
                                    ¿Estás seguro de proceder?
                                  </AlertDialogTitle>
                                  <AlertDialogDescription>
                                    Al solicitar la constancia de no adeudo, el servicio de préstamo externo quedará inhabilitado hasta que finalice tu trámite.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                  <AlertDialogAction onClick={handleRequestCertificate}>
                                    Confirmar y Solicitar
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                             {!!(userData as any)?.debtAmount && (userData as any).debtAmount > 0 && (
                                <p className='text-xs text-destructive text-center'>Debes saldar tu adeudo para poder solicitar una constancia.</p>
                            )}

                            {userCertificates && userCertificates.length > 0 && (
                              <div className='mt-4 space-y-2'>
                                <h4 className='font-semibold text-center border-b pb-2'>Mis Solicitudes de Constancia</h4>
                                <div className="max-h-60 overflow-y-auto p-1">
                                    {userCertificates.map(cert => (
                                    <div key={cert.id} className='flex items-center justify-between rounded-md border p-3 mb-2'>
                                        <div>
                                        <p className='text-sm font-medium'>Solicitud del {format(new Date(cert.requestDate), 'dd/MM/yyyy')}</p>
                                        <StatusBadge status={cert.status} />
                                        </div>
                                        <Button
                                        size="sm"
                                        onClick={() => handleDownloadCertificate(cert)}
                                        disabled={!cert.downloadEnabled || cert.status !== 'approved'}
                                        aria-label={`Descargar constancia del ${format(new Date(cert.requestDate), 'dd/MM/yyyy')}`}
                                        >
                                        <Download className="h-4 w-4" />
                                        </Button>
                                    </div>
                                    ))}
                                </div>
                              </div>
                            )}

                          {isUserRole && (
                              <>
                                <Separator />
                                <Accordion type="single" collapsible className="w-full">
                                    <AccordionItem value="scholarship">
                                    <AccordionTrigger className='font-semibold'>Programa de Habilidades Profesionales</AccordionTrigger>
                                    <AccordionContent>
                                        <p className="text-sm text-muted-foreground mb-4">Aplica a una de nuestras vacantes de becario.</p>
                                        <Accordion type="single" collapsible className="w-full">
                                        {SCHOLARSHIP_VACANCIES.map((item, index) => (
                                            <AccordionItem value={`subitem-${index}`} key={item.library}>
                                                <AccordionTrigger>{item.library}</AccordionTrigger>
                                                <AccordionContent>
                                                    <div className="space-y-4">
                                                        {item.vacancies.map((vacancy) => (
                                                            <Dialog key={vacancy.id} open={isScholarshipFormOpen} onOpenChange={setIsScholarshipFormOpen}>
                                                                <div className="flex items-center justify-between rounded-md border p-4">
                                                                    <p className="font-medium">{vacancy.title}</p>
                                                                    <DialogTrigger asChild>
                                                                        <Button size="sm">Aplicar</Button>
                                                                    </DialogTrigger>
                                                                </div>
                                                                <DialogContent className="sm:max-w-[625px]">
                                                                    <DialogHeader>
                                                                        <DialogTitle>Solicitud de Beca</DialogTitle>
                                                                        <DialogDescription>
                                                                            Completa tus datos para aplicar a la vacante.
                                                                        </DialogDescription>
                                                                    </DialogHeader>
                                                                    <ScholarshipForm 
                                                                        vacancyTitle={vacancy.title} 
                                                                        library={item.library}
                                                                        onFormSubmit={() => setIsScholarshipFormOpen(false)}
                                                                    />
                                                                </DialogContent>
                                                            </Dialog>
                                                        ))}
                                                    </div>
                                                </AccordionContent>
                                            </AccordionItem>
                                        ))}
                                        </Accordion>
                                    </AccordionContent>
                                    </AccordionItem>
                                </Accordion>
                              </>
                            )}

                        </CardContent>
                    </Card>
                  
                  <Separator />

                  <Button
                    onClick={handleLogout}
                    variant="outline"
                    className="w-full"
                  >
                    Cerrar Sesión
                  </Button>
                </CardContent>
              </Card>
            </div>
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Recomendaciones</CardTitle>
                  <CardDescription>
                    Estamos realizando mantenimiento en el sistema de
                    recomendaciones. Vuelve más tarde.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex h-64 items-center justify-center">
                  <Loader className="h-8 w-8 animate-spin text-muted-foreground" />
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="loans" className="mt-8">
            <Card className="mb-8 transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                <CardHeader>
                    <CardTitle>Búsqueda en el Catálogo</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex w-full items-center space-x-2">
                        <Input
                        type="text"
                        placeholder="Buscar en el catálogo por título, autor o palabra clave..."
                        className="flex-1"
                        />
                        <Button type="submit">
                        <Search className="h-4 w-4 mr-2" />
                        Buscar
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <div className="space-y-8">
                 <Card className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                    <CardHeader>
                        <CardTitle>Préstamos Activos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead>Título</TableHead>
                            <TableHead>Fecha de Préstamo</TableHead>
                            <TableHead>Fecha de Vencimiento</TableHead>
                            <TableHead className="text-right">Acciones</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {currentLoans.map((loan) => (
                            <TableRow key={loan.title}>
                                <TableCell className="font-medium">{loan.title}</TableCell>
                                <TableCell>{loan.loanDate}</TableCell>
                                <TableCell>{loan.dueDate}</TableCell>
                                <TableCell className="text-right">
                                <Button variant="outline" size="sm">Renovar</Button>
                                </TableCell>
                            </TableRow>
                            ))}
                        </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <Card className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                    <CardHeader>
                        <CardTitle>Historial de Préstamos</CardTitle>
                    </CardHeader>
                    <CardContent>
                       <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead>Título</TableHead>
                            <TableHead>Fecha de Devolución</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {loanHistory.map((loan) => (
                            <TableRow key={loan.title}>
                                <TableCell className="font-medium">{loan.title}</TableCell>
                                <TableCell>{loan.returnDate}</TableCell>
                            </TableRow>
                            ))}
                        </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </TabsContent>

        {isBibliotecarioOrSuperAdmin && (
          <TabsContent value="stats" className="mt-8">
            <Card className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader>
                <CardTitle>Captura de Estadísticas Mensuales</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <form className="mx-auto max-w-lg space-y-6" onSubmit={handleStatsSubmit}>
                  <div>
                    <Label htmlFor="library">Biblioteca</Label>
                    <Select value={stats.library} onValueChange={(value) => handleStatsChange('library', value)}>
                      <SelectTrigger id="library">
                        <SelectValue placeholder="Selecciona una biblioteca" />
                      </SelectTrigger>
                      <SelectContent>
                        {LIBRARY_BRANCHES.map(branch => (
                          <SelectItem key={branch.name} value={branch.name}>{branch.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="month">Mes</Label>
                      <Select value={stats.month} onValueChange={(value) => handleStatsChange('month', value)}>
                        <SelectTrigger id="month">
                          <SelectValue placeholder="Selecciona un mes" />
                        </SelectTrigger>
                        <SelectContent>
                          {months.map(month => (
                            <SelectItem key={month.value} value={String(month.value)}>{month.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="year">Año</Label>
                       <Select value={stats.year} onValueChange={(value) => handleStatsChange('year', value)}>
                        <SelectTrigger id="year">
                          <SelectValue placeholder="Selecciona un año" />
                        </SelectTrigger>
                        <SelectContent>
                          {years.map(year => (
                            <SelectItem key={year} value={String(year)}>{year}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                   {STAT_CATEGORIES.map((category) => (
                    <div key={category.id}>
                        <Label htmlFor={category.id}>{category.label}</Label>
                        <Input
                        id={category.id}
                        type="number"
                        placeholder={`Ej. ${category.placeholder}`}
                        value={stats[category.id as keyof typeof stats]}
                        onChange={(e) => handleStatsChange(e.target.id, e.target.value)}
                        />
                    </div>
                  ))}
                  <Button type="submit" className="w-full">Guardar Estadísticas</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        )}
        {isSuperAdmin && (
          <TabsContent value="admin" className="mt-8">
            <Card className="transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-6 w-6 text-primary" />
                  Panel de Administración
                </CardTitle>
                 <CardDescription>
                    Gestiona usuarios, roles y datos del sistema.
                 </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="certificates" className="w-full">
                  <TabsList>
                    <TabsTrigger value="roles">Roles</TabsTrigger>
                    <TabsTrigger value="users">Usuarios</TabsTrigger>
                    <TabsTrigger value="loans">Préstamos</TabsTrigger>
                    <TabsTrigger value="certificates">Gestionar Constancias</TabsTrigger>
                    <TabsTrigger value="edit-stats">Editar Estadísticas</TabsTrigger>
                    <TabsTrigger value="bulk-upload">Carga Masiva</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="certificates" className="mt-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Solicitudes de Constancia de No Adeudo</CardTitle>
                        <CardDescription>Aprueba, rechaza y gestiona las solicitudes de los usuarios.</CardDescription>
                        <div className="pt-4">
                          <Label htmlFor="cert-filter">Filtrar por estado</Label>
                          <Select value={certificateFilter} onValueChange={(value) => setCertificateFilter(value as any)}>
                            <SelectTrigger id="cert-filter" className="w-full sm:w-[200px]">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="all">Todas</SelectItem>
                              <SelectItem value="pending">Pendientes</SelectItem>
                              <SelectItem value="approved">Aprobadas</SelectItem>
                              <SelectItem value="rejected">Rechazadas</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </CardHeader>
                      <CardContent>
                        {areCertificatesLoading ? (
                          <div className="flex justify-center p-8"><Loader className="animate-spin" /></div>
                        ) : (
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>Solicitante</TableHead>
                                <TableHead>Fecha Solicitud</TableHead>
                                <TableHead>Estado</TableHead>
                                <TableHead>Autorizado por</TableHead>
                                <TableHead className="text-right">Acciones</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {allCertificates?.map(cert => (
                                <TableRow key={cert.id}>
                                  <TableCell>
                                    <div className="font-medium">{cert.userName}</div>
                                    <div className="text-sm text-muted-foreground">{cert.userEmail}</div>
                                  </TableCell>
                                  <TableCell>{format(new Date(cert.requestDate), 'P p', { locale: es })}</TableCell>
                                  <TableCell><StatusBadge status={cert.status} /></TableCell>
                                  <TableCell>{cert.authorizedByName || 'N/A'}</TableCell>
                                  <TableCell className="text-right space-x-2">
                                    <Button variant="ghost" size="icon" onClick={() => handlePreviewCertificate(cert)}><Eye className="h-4 w-4" /></Button>
                                    {cert.status === 'pending' && (
                                      <>
                                        <Button variant="outline" size="sm" onClick={() => handleUpdateCertificate(cert, 'approved')}>Aprobar</Button>
                                        <Button variant="destructive" size="sm" onClick={() => handleUpdateCertificate(cert, 'rejected')}>Rechazar</Button>
                                      </>
                                    )}
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        )}
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="roles" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Gestionar Roles de Usuario</CardTitle>
                            <CardDescription>Asigna o cambia el rol de un usuario existente.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleRoleUpdate} className="flex flex-col gap-4 sm:flex-row sm:items-end">
                                <div className="flex-grow">
                                    <Label htmlFor="userEmail">Correo del Usuario</Label>
                                    <Input 
                                        id="userEmail" 
                                        type="email" 
                                        placeholder="usuario@uacj.mx" 
                                        value={roleManagementEmail}
                                        onChange={(e) => setRoleManagementEmail(e.target.value)}
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="userRole">Asignar Rol</Label>
                                     <Select value={roleManagementRole} onValueChange={(value) => setRoleManagementRole(value as UserRole)}>
                                        <SelectTrigger id="userRole">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="user">Usuario</SelectItem>
                                            <SelectItem value="bibliotecario">Bibliotecario</SelectItem>
                                            <SelectItem value="superadmin">Superadministrador</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <Button type="submit">Actualizar Rol</Button>
                            </form>
                        </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="users" className="mt-6 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Lista de Usuarios</CardTitle>
                            <CardDescription>Visualiza y administra todos los usuarios registrados.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="mb-4">
                              <div className="relative">
                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input placeholder="Buscar por nombre o correo..." className="pl-8" />
                              </div>
                            </div>
                            <Table>
                                <TableHeader>
                                  <TableRow>
                                      <TableHead>Nombre</TableHead>
                                      <TableHead>Email</TableHead>
                                      <TableHead>Rol</TableHead>
                                      <TableHead className="text-right">Acciones</TableHead>
                                  </TableRow>
                                </TableHeader>
                                <TableBody>
                                  {usersData?.map(u => (
                                    <TableRow key={u.id}>
                                      <TableCell>{(u as any).displayName}</TableCell>
                                      <TableCell>{u.email}</TableCell>
                                      <TableCell>{(u as any).role}</TableCell>
                                      <TableCell className="text-right">
                                        <AlertDialog>
                                          <AlertDialogTrigger asChild>
                                            <Button variant="destructive" size="icon" disabled={u.id === user?.uid}>
                                              <Trash2 className="h-4 w-4" />
                                            </Button>
                                          </AlertDialogTrigger>
                                          <AlertDialogContent>
                                            <AlertDialogHeader><AlertDialogTitle>¿Seguro?</AlertDialogTitle><AlertDialogDescription>Esta acción no se puede deshacer. Esto eliminará permanentemente al usuario.</AlertDialogDescription></AlertDialogHeader>
                                            <AlertDialogFooter>
                                              <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                              <AlertDialogAction onClick={() => handleDeleteUser(u.id)}>Eliminar</AlertDialogAction>
                                            </AlertDialogFooter>
                                          </AlertDialogContent>
                                        </AlertDialog>
                                      </TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle>Usuarios Deudores</CardTitle>
                        <CardDescription>Usuarios con adeudos pendientes.</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Nombre</TableHead>
                              <TableHead>Email</TableHead>
                              <TableHead>Adeudo</TableHead>
                              <TableHead className="text-right">Acciones</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {debtorUsers.length > 0 ? (
                              debtorUsers.map(u => (
                                <TableRow key={u.id}>
                                  <TableCell>{(u as any).displayName}</TableCell>
                                  <TableCell>{u.email}</TableCell>
                                  <TableCell className="text-destructive font-medium">${((u as any).debtAmount || 0).toFixed(2)}</TableCell>
                                  <TableCell className="text-right">
                                    <Button variant="secondary" size="sm" onClick={() => handleClearDebt(u.id)}>
                                      <DollarSign className="mr-2 h-4 w-4" />
                                      Saldar Adeudo
                                    </Button>
                                  </TableCell>
                                </TableRow>
                              ))
                            ) : (
                              <TableRow>
                                <TableCell colSpan={4} className="text-center text-muted-foreground">
                                  No hay usuarios con adeudos pendientes.
                                </TableCell>
                              </TableRow>
                            )}
                          </TableBody>
                        </Table>
                      </CardContent>
                      <CardFooter className="justify-end">
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="destructive" disabled={debtorUsers.length === 0}>
                              Saldar Todos los Adeudos
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>¿Estás absolutamente seguro?</AlertDialogTitle>
                              <AlertDialogDescription>
                                Esta acción saldará los adeudos de <strong>todos</strong> los usuarios deudores. Esta operación no se puede deshacer.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancelar</AlertDialogCancel>
                              <AlertDialogAction onClick={handleClearAllDebts}>
                                Sí, saldar todo
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </CardFooter>
                    </Card>
                  </TabsContent>
                   <TabsContent value="loans" className="mt-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Solicitudes de Apartado de Cubículos</CardTitle>
                        <CardDescription>Visualiza las próximas reservaciones de cubículos de estudio.</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Cubículo</TableHead>
                              <TableHead>Biblioteca</TableHead>
                              <TableHead>Usuario</TableHead>
                              <TableHead>Email</TableHead>
                              <TableHead>Fecha y Hora</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {studyRoomBookings.map((booking, index) => (
                              <TableRow key={index}>
                                <TableCell className="font-medium">{booking.room}</TableCell>
                                <TableCell>{booking.library}</TableCell>
                                <TableCell>{booking.user}</TableCell>
                                <TableCell>{booking.email}</TableCell>
                                <TableCell>{format(new Date(booking.dateTime), "P p", { locale: es })}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  <TabsContent value="edit-stats" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Modificar Datos de Estadísticas</CardTitle>
                            <CardDescription>Busca y edita una entrada de estadísticas existente.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
                                    <div className="sm:col-span-2">
                                        <Label htmlFor="search-library">Biblioteca</Label>
                                        <Select>
                                            <SelectTrigger id="search-library">
                                                <SelectValue placeholder="Selecciona biblioteca" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {LIBRARY_BRANCHES.map(branch => (
                                                <SelectItem key={branch.name} value={branch.name}>{branch.name}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div>
                                        <Label htmlFor="search-month">Mes</Label>
                                        <Select>
                                            <SelectTrigger id="search-month">
                                                <SelectValue placeholder="Selecciona mes" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {months.map(month => (
                                                    <SelectItem key={month.value} value={String(month.value)}>{month.label}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div>
                                        <Label htmlFor="search-year">Año</Label>
                                        <Select>
                                            <SelectTrigger id="search-year">
                                                <SelectValue placeholder="Selecciona año" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {years.map(year => (
                                                    <SelectItem key={year} value={String(year)}>{year}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    
                                </div>
                                <Button type="button" className="w-full sm:w-auto">
                                    <Search className="mr-2 h-4 w-4" />
                                    Buscar Entrada
                                </Button>
                                <div className="mt-6 border-t pt-6 space-y-4">
                                    <h4 className="font-semibold">Editar Datos Encontrados</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div>
                                            <Label htmlFor="edit-loans">Préstamos</Label>
                                            <Input id="edit-loans" type="number" placeholder="Préstamos" disabled />
                                        </div>
                                        <div>
                                            <Label htmlFor="edit-users">Usuarios</Label>
                                            <Input id="edit-users" type="number" placeholder="Usuarios" disabled />
                                        </div>
                                        <div>
                                            <Label htmlFor="edit-advisory">Asesorías</Label>
                                            <Input id="edit-advisory" type="number" placeholder="Asesorías" disabled />
                                        </div>
                                    </div>
                                    <Button type="submit" disabled className="w-full">
                                        <Pencil className="mr-2 h-4 w-4" />
                                        Guardar Cambios
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="bulk-upload" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Carga Masiva desde Excel</CardTitle>
                            <CardDescription>Sube un archivo .xlsx o .csv para agregar múltiples registros de estadísticas a la vez.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="p-4 border-2 border-dashed rounded-lg text-center">
                                    <p className="mb-2 text-sm text-muted-foreground">Asegúrate de que tu archivo tenga las columnas: `library`, `month`, `year`, `loans`, `users`, `advisory`.</p>
                                    <Button asChild variant="outline">
                                        <label htmlFor="excel-upload" className="cursor-pointer">
                                            <FileUp className="mr-2 h-4 w-4" />
                                            Seleccionar Archivo
                                            <Input id="excel-upload" type="file" className="sr-only" accept=".xlsx, .csv" />
                                        </label>
                                    </Button>
                                </div>
                                <Button className="w-full" disabled>
                                    Subir Archivo
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}
