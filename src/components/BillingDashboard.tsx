import { useState, useEffect } from 'react'
import type { ChangeEventHandler } from 'react'
import type { Invoice } from '../store/Invoice'

export default function BillingDashboard({ invoices, changeHandler }: { invoices: Invoice[]; changeHandler: ChangeEventHandler<HTMLInputElement> }) {
    const [input, setInput] = useState('')
    const [filteredInvoices, setFilteredInvoices] = useState<Invoice[]>(invoices);
    const [statusFilter, setStatusFilter] = useState('')

    useEffect(() => {
        const handler = setTimeout(() => {
            // debounce foo
            const result = invoices.filter(invoice => {
                const filteredNames = invoice.clientName.toLowerCase().includes(input.toLowerCase())
                const filteredStatus = !statusFilter || invoice.status === statusFilter;
                return filteredNames && filteredStatus
            });
            setFilteredInvoices(result);
        }, 500);
        return () => clearTimeout(handler);
    }, [input, statusFilter, invoices]);

    return (
        <div className='flex flex-col justify-center rounded-lg items-center gap-2'>
            <h1>Invoices</h1>
            <label htmlFor='invoice-input'></label>
            <input
                type='text'
                id='invoice-input'
                value={input}
                onChange={(e) => { setInput(e.target.value); changeHandler(e); }}
                className='border border-amber-500 rounded-lg p-1 m-1' />
            <label htmlFor='status-select'>Select status</label>
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} id='status-select'>
                <option value=''>All</option>
                {Array.from(new Set(invoices.map(i => i.status))).map(status => (
                    <optgroup>
                        <option
                            key={status}
                            value={status}>
                            {status}
                        </option>
                    </optgroup>
                ))}
            </select>
            <table className='border border-blue-500'>
                <thead className='border border-blue-500'>
                    <tr>
                        <th>ID</th>
                        <th>Client Name</th>
                        <th>Amount</th>
                        <th>Currency</th>
                        <th>Status</th>
                        <th>Date</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredInvoices.length > 0 ? (
                        filteredInvoices.map((invoice: (Invoice)) =>
                            <tr key={invoice.id}>
                                <td>{invoice.id}</td>
                                <td>{invoice.clientName}</td>
                                <td>{invoice.amount}</td>
                                <td>{invoice.currency}</td>
                                <td>{invoice.status}</td>
                                <td>{invoice.dueDate}</td>
                            </tr>)
                    ) : (
                        <td colSpan={6}>No clients found</td>
                    )}
                </tbody>
            </table>
        </div>
    )
}