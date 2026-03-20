import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useMutation, useQuery } from '@apollo/client/react';
import { useParams, useNavigate } from 'react-router-dom';
import { CREATE_TICKET_MUTATION, UPDATE_TICKET_MUTATION, GET_TICKETS_QUERY, GET_TICKET_QUERY } from '../api/ticket.graphql';
import type { CreateTicketInput } from '../interfaces/ticket.interface';

export const useTicketForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateTicketInput>();

  const { data: ticketData, loading: loadingQuery, error: queryError } = useQuery<{ ticket: CreateTicketInput }>(GET_TICKET_QUERY, {
    variables: { id },
    skip: !isEditMode,
    fetchPolicy: 'network-only', 
  });

  useEffect(() => {

    console.log("🔍 DATOS RECIBIDOS DE NESTJS:", ticketData);

    console.log("🔍 DIAGNÓSTICO PROFUNDO:", { 
      cargando: loadingQuery, 
      datos: ticketData, 
      error_del_backend: queryError 
    });

    if (ticketData && ticketData.ticket) {
      const ticket = ticketData.ticket;
      let fechaFormateada = '';
      
      try {
        if (ticket.fecha_problema) {
          fechaFormateada = new Date(ticket.fecha_problema).toISOString().split('T')[0];
        }
      } catch (e) {
        console.warn("Error con la fecha:", e);
      }

      reset({
        id_usuario: ticket.id_usuario,
        nombre_usuario: ticket.nombre_usuario,
        correo: ticket.correo,
        telefono: ticket.telefono,
        empresa: ticket.empresa,
        producto: ticket.producto,
        version_producto: ticket.version_producto,
        sistema_operativo: ticket.sistema_operativo,
        tipo_problema: ticket.tipo_problema,
        prioridad: ticket.prioridad,
        fecha_problema: fechaFormateada,
        descripcion_problema: ticket.descripcion_problema,
        acciones_realizadas: ticket.acciones_realizadas,
      });
    }
  }, [ticketData, loadingQuery, queryError, reset]);

  const [createTicket, { loading: loadingCreate, error: errorCreate }] = useMutation(CREATE_TICKET_MUTATION, {
    refetchQueries: [{ query: GET_TICKETS_QUERY }],
  });

  const [updateTicket, { loading: loadingUpdate, error: errorUpdate }] = useMutation(UPDATE_TICKET_MUTATION, {
    refetchQueries: [{ query: GET_TICKETS_QUERY }],
  });

  const onSubmit = async (data: CreateTicketInput) => {
    try {
      if (isEditMode) {
        await updateTicket({ variables: { updateTicketInput: { id, ...data } } });
        alert('Ticket actualizado con éxito');
      } else {
        await createTicket({ variables: { createTicketInput: data } });
        alert('Ticket creado con éxito');
      }
      navigate('/');
    } catch (err) {
      console.error('Error al guardar:', err);
      alert('Error al comunicarse con el servidor');
    }
  };

  return {
    register,
    submitHandler: handleSubmit(onSubmit),
    errors,
    isSubmitting: loadingCreate || loadingUpdate,
    isLoadingData: loadingQuery,
    apiError: errorCreate || errorUpdate,
    isEditMode,
  };
};