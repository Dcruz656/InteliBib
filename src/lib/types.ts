
export interface CertificateOfNoDebt {
    id: string;
    userId: string;
    userName: string;
    userEmail: string;
    requestDate: string;
    issueDate?: string;
    status: 'pending' | 'approved' | 'rejected';
    downloadEnabled: boolean;
    authorizedById?: string;
    authorizedByName?: string;
}

    