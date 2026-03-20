import { useQuery, useMutation } from '@apollo/client/react';
import { Link } from 'react-router-dom';
import { GET_TICKETS_QUERY, DELETE_TICKET_MUTATION } from '../api/ticket.graphql';
import type { Ticket } from '../interfaces/ticket.interface';
import { Trash2, Edit, AlertCircle, Clock, PlusCircle } from 'lucide-react';

export const TicketsListPage = () => {
  const { data, loading, error } = useQuery<{ tickets: Ticket[] }>(GET_TICKETS_QUERY, {
    fetchPolicy: 'cache-and-network',
  });

  const [deleteTicket] = useMutation(DELETE_TICKET_MUTATION, {
    refetchQueries: [{ query: GET_TICKETS_QUERY }], 
  });   

  const handleDelete = async (id: string, nombre: string) => {
    const isConfirmed = window.confirm(`¿Estás seguro de que deseas eliminar el ticket de ${nombre}?`);
    if (isConfirmed) {
      try {
        await deleteTicket({ variables: { id } });
      } catch (err) {
        console.error(err);
        alert('Error al eliminar el ticket');
      }
    }
  };

  if (loading && !data) return <div className="p-10 text-center text-xl text-gray-600 font-semibold mt-20">Cargando tickets de soporte...</div>;
  if (error) return <div className="p-10 text-center text-red-600 mt-20"><AlertCircle className="mx-auto h-12 w-12 mb-4"/> Error de conexión: {error.message}</div>;

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tickets</h1>
          <p className="text-gray-500 mt-1">Gestión y seguimiento de incidencias reportadas.</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="bg-blue-100 text-blue-800 px-4 py-2.5 rounded-lg font-bold flex items-center shadow-sm border border-blue-200">
            <Clock className="w-5 h-5 mr-2 text-blue-600" />
            Activos: {data?.tickets?.length || 0}
          </div>
          
          <Link 
            to="/crear"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold flex items-center shadow-md transition-all hover:-translate-y-0.5 active:translate-y-0"
          >
            <PlusCircle className="w-5 h-5 mr-2" />
            Agregar Ticket
          </Link>
        </div>
      </div>

      <div className="bg-white shadow-xl rounded-lg overflow-hidden border border-gray-100">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Usuario / Correo</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Problema</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Prioridad</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Fecha de Creación</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {(!data?.tickets || data.tickets.length === 0) ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500 italic">
                    No hay tickets registrados en este momento.
                  </td>
                </tr>
              ) : (
                data.tickets.map((ticket) => (
                  <tr key={ticket.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-semibold text-gray-900">{ticket.nombre_usuario}</div>
                      <div className="text-sm text-gray-500">{ticket.correo}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 font-medium">{ticket.tipo_problema}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full shadow-sm
                        ${ticket.prioridad.toLowerCase().includes('alta') ? 'bg-red-100 text-red-800' : 
                          ticket.prioridad.toLowerCase().includes('media') ? 'bg-yellow-100 text-yellow-800' : 
                          ticket.prioridad.toLowerCase().includes('resuelto') ? 'bg-green-100 text-green-800' :
                          'bg-blue-100 text-blue-800'}`}>
                        {ticket.prioridad}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(ticket.fecha_creacion).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      
                      <Link 
                        to={`/editar/${ticket.id}`}
                        className="text-blue-600 hover:text-blue-900 mr-4 transition-colors"
                        title="Editar Ticket"
                      >
                        <Edit className="w-5 h-5 inline" />
                      </Link>

                      <button 
                        onClick={() => handleDelete(ticket.id, ticket.nombre_usuario)}
                        className="text-red-600 hover:text-red-900 transition-colors"
                        title="Eliminar Ticket"
                      >
                        <Trash2 className="w-5 h-5 inline" />
                      </button>

                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};