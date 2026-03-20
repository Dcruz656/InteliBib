
'use client';

import jsPDF from 'jspdf';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface CertificateData {
    userName: string;
    userEmail: string;
    issueDate: string;
    authorizedByName: string;
}

export function generateCertificatePDF(data: CertificateData) {
    const doc = new jsPDF();

    // Set fonts and colors
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.setTextColor(0, 51, 102); // UACJ Blue

    // Header
    doc.text('UNIVERSIDAD AUTÓNOMA DE CIUDAD JUÁREZ', doc.internal.pageSize.getWidth() / 2, 20, { align: 'center' });
    doc.setFontSize(14);
    doc.text('Subdirección de Servicios Bibliotecarios', doc.internal.pageSize.getWidth() / 2, 30, { align: 'center' });

    doc.setLineWidth(0.5);
    doc.line(20, 35, doc.internal.pageSize.getWidth() - 20, 35);

    // Title
    doc.setFontSize(16);
    doc.text('CONSTANCIA DE NO ADEUDO', doc.internal.pageSize.getWidth() / 2, 50, { align: 'center' });

    // Body
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);

    const bodyText = `
Por medio de la presente se hace constar que el/la C. ${data.userName}, 
con correo electrónico ${data.userEmail}, no presenta adeudos de material 
bibliográfico en el Sistema de Bibliotecas de la Universidad Autónoma de 
Ciudad Juárez.

Esta constancia se extiende a petición del interesado para los fines que a 
él/ella convengan.
`;

    doc.text(bodyText, 20, 70, { maxWidth: doc.internal.pageSize.getWidth() - 40 });

    // Date
    const formattedIssueDate = format(new Date(data.issueDate), "'a' dd 'de' MMMM 'de' yyyy", { locale: es });
    doc.text(`Ciudad Juárez, Chihuahua, ${formattedIssueDate}.`, 20, 120);

    // Signature
    doc.text('ATENTAMENTE', doc.internal.pageSize.getWidth() / 2, 150, { align: 'center' });
    doc.text('“Por una vida científica y una ciencia vital”', doc.internal.pageSize.getWidth() / 2, 155, { align: 'center' });

    doc.line(60, 180, doc.internal.pageSize.getWidth() - 60, 180);
    doc.setFont('helvetica', 'bold');
    doc.text(data.authorizedByName, doc.internal.pageSize.getWidth() / 2, 185, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    doc.text('Subdirección de Servicios Bibliotecarios', doc.internal.pageSize.getWidth() / 2, 190, { align: 'center' });
    
    // Footer
    doc.setLineWidth(0.2);
    doc.line(20, doc.internal.pageSize.getHeight() - 20, doc.internal.pageSize.getWidth() - 20, doc.internal.pageSize.getHeight() - 20);
    doc.setFontSize(8);
    doc.text('Este es un documento oficial generado por el sistema IntelliLib.', doc.internal.pageSize.getWidth() / 2, doc.internal.pageSize.getHeight() - 15, { align: 'center' });

    // Save the PDF
    doc.save(`Constancia_No_Adeudo_${data.userName.replace(/\s/g, '_')}.pdf`);
}

    