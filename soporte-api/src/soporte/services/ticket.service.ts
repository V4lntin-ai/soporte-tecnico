import { NotFoundException } from '@nestjs/common';
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ticket } from '../entities/ticket.entity';
import { CreateTicketInput } from '../dtos/create-ticket.input';
import { UpdateTicketInput } from '../dtos/update-ticket.input';

@Injectable()
export class TicketService {
  constructor(
    @InjectRepository(Ticket)
    private readonly ticketRepository: Repository<Ticket>,
  ) {}

  async createTicket(createTicketInput: CreateTicketInput): Promise<Ticket> {
    try {
      const newTicket = this.ticketRepository.create(createTicketInput);
      
      return await this.ticketRepository.save(newTicket);
    } catch (error) {
      console.error('Error al guardar el ticket:', error);
      throw new InternalServerErrorException('Error interno al crear el ticket de soporte');
    }
  }

  async findAllTickets(): Promise<Ticket[]> {
    return await this.ticketRepository.find();
  }

  async updateTicket(id: string, updateData: Omit<UpdateTicketInput, 'id'>): Promise<Ticket> {
    const ticket = await this.ticketRepository.preload({
      id: id,
      ...updateData,
    });

    if (!ticket) {
      throw new NotFoundException(`El ticket con ID ${id} no existe`);
    }

    return await this.ticketRepository.save(ticket);
  }

  async deleteTicket(id: string): Promise<boolean> {
    const result = await this.ticketRepository.delete(id);
    return (result.affected ?? 0) > 0;
  }

  async findOneTicket(id: string): Promise<Ticket> {
    const ticket = await this.ticketRepository.findOneBy({ id });
    if (!ticket) {
      throw new NotFoundException(`Ticket con ID ${id} no encontrado`);
    }
    return ticket;
  }
}