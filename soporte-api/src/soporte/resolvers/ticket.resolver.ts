import { Resolver, Mutation, Args, Query, ID } from '@nestjs/graphql';
import { TicketService } from '../services/ticket.service';
import { Ticket } from '../entities/ticket.entity';
import { CreateTicketInput } from '../dtos/create-ticket.input';
import { UpdateTicketInput } from '../dtos/update-ticket.input';

@Resolver(() => Ticket)
export class TicketResolver {
  constructor(private readonly ticketService: TicketService) {}

  @Mutation(() => Ticket)
  async createTicket(
    @Args('createTicketInput') createTicketInput: CreateTicketInput,
  ): Promise<Ticket> {
    return this.ticketService.createTicket(createTicketInput);
  }

  @Mutation(() => Ticket)
  async updateTicket(
    @Args('updateTicketInput') updateTicketInput: UpdateTicketInput,
  ): Promise<Ticket> {
    return this.ticketService.updateTicket(updateTicketInput.id, updateTicketInput);
  }

  @Mutation(() => Boolean)
  async deleteTicket(
    @Args('id', { type: () => String }) id: string,
  ): Promise<boolean> {
    return this.ticketService.deleteTicket(id);
  }

  @Query(() => Ticket, { name: 'ticket' })
  async findOne(@Args('id', { type: () => ID }) id: string): Promise<Ticket> {
    return this.ticketService.findOneTicket(id);
  }
  
  @Query(() => [Ticket], { name: 'tickets' })
  async findAll(): Promise<Ticket[]> {
    return this.ticketService.findAllTickets();
  } 
}