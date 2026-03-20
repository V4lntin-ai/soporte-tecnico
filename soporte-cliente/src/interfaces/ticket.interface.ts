export interface CreateTicketInput {
  id_usuario: string;
  nombre_usuario: string;
  correo: string;
  telefono: string;
  empresa: string;
  producto: string;
  version_producto: string;
  sistema_operativo: string;
  tipo_problema: string;
  prioridad: string;
  fecha_problema: string;
  descripcion_problema: string;
  acciones_realizadas: string;
}

export interface Ticket extends CreateTicketInput {
  id: string;
  fecha_creacion: Date;
}