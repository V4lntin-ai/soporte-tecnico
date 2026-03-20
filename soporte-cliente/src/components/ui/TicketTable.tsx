import React from 'react';
import type { Ticket } from '../../interfaces/ticket.interface';

interface TicketTableProps {
  tickets: Ticket[];
  isLoading: boolean;
}

export const TicketTable: React.FC<TicketTableProps> = ({ tickets, isLoading }) => {
  if (isLoading) {
    return <div className="text-center py-8 text-gray-500">Cargando tickets...</div>;
  }

  if (!tickets || tickets.length === 0) {
    return <div className="text-center py-8 text-gray-500 bg-white rounded-lg shadow mt-8 border border-gray-200">No hay tickets registrados aún.</div>;
  }

  return (
    <div className="mt-10 overflow-x-auto bg-white rounded-xl shadow-lg border border-gray-100">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">ID / Fecha</th>
            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Usuario</th>
            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Problema</th>
            <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">Prioridad</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {tickets.map((ticket) => (
            <tr key={ticket.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-medium text-gray-900">{ticket.id.split('-')[0]}...</div>
                <div className="text-xs text-gray-500">{new Date(ticket.fecha_creacion).toLocaleDateString()}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-semibold text-gray-900">{ticket.nombre_usuario}</div>
                <div className="text-sm text-gray-500">{ticket.correo}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-900">{ticket.tipo_problema}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-center">
                <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                  ${ticket.prioridad.toLowerCase() === 'alta' ? 'bg-red-100 text-red-800' : 
                    ticket.prioridad.toLowerCase() === 'media' ? 'bg-yellow-100 text-yellow-800' : 
                    'bg-green-100 text-green-800'}`}>
                  {ticket.prioridad}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};