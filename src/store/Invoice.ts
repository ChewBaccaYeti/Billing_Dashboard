type InvoiceCurrency = 'USD' | 'EUR'
type InvoiceStatus = 'paid' | 'overdue' | 'pending'

export interface Invoice {
    id: number,
    clientName: string,
    amount: number,
    currency: InvoiceCurrency,
    status: InvoiceStatus,
    dueDate: string,
}

export const initialInvoices: Invoice[] = [
    {
        id: 1,
        clientName: 'John Smith',
        amount: 1250.50,
        currency: 'EUR',
        status: 'paid',
        dueDate: '2026-11-20',
    },
    {
        id: 2,
        clientName: 'Anna Brown',
        amount: 2400,
        currency: 'USD',
        status: 'pending',
        dueDate: '2026-11-25',
    },
    {
        id: 3,
        clientName: 'Michael Johnson',
        amount: 850.75,
        currency: 'EUR',
        status: 'overdue',
        dueDate: '2026-11-15',
    },
    {
        id: 4,
        clientName: 'Sarah Wilson',
        amount: 3200,
        currency: 'USD',
        status: 'pending',
        dueDate: '2026-11-28',
    },
    {
        id: 5,
        clientName: 'David Miller',
        amount: 1750.25,
        currency: 'USD',
        status: 'paid',
        dueDate: '2026-11-18',
    },
];