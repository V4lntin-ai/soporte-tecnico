import { gql } from '@apollo/client';

export const CREATE_TICKET_MUTATION = gql`
  mutation CreateTicket($createTicketInput: CreateTicketInput!) {
    createTicket(createTicketInput: $createTicketInput) {
      id
      nombre_usuario
      tipo_problema
      fecha_creacion
    }
  }
`;

export const GET_TICKETS_QUERY = gql`
  query GetTickets {
    tickets {
      id
      nombre_usuario
      correo
      tipo_problema
      prioridad
      fecha_creacion
    }
  }
`;

export const UPDATE_TICKET_MUTATION = gql`
  mutation UpdateTicket($updateTicketInput: UpdateTicketInput!) {
    updateTicket(updateTicketInput: $updateTicketInput) {
      id
      tipo_problema
      prioridad
    }
  }
`;

export const DELETE_TICKET_MUTATION = gql`
  mutation DeleteTicket($id: String!) {
    deleteTicket(id: $id)
  }
`;

export const GET_TICKET_QUERY = gql`
  query GetTicket($id: ID!) {
    ticket(id: $id) {
      id
      id_usuario
      nombre_usuario
      correo
      telefono
      empresa
      producto
      version_producto
      sistema_operativo
      tipo_problema
      prioridad
      fecha_problema
      descripcion_problema
      acciones_realizadas
    }
  }
`;