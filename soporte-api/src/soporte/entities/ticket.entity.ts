import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity({ name: 'tickets_soporte' })
@ObjectType()
export class Ticket {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field()
  @Column()
  id_usuario: string;

  @Field()
  @Column()
  nombre_usuario: string;

  @Field()
  @Column()
  correo: string;

  @Field()
  @Column()
  telefono: string;

  @Field()
  @Column()
  empresa: string;

  @Field()
  @Column()
  producto: string;

  @Field()
  @Column()
  version_producto: string;

  @Field()
  @Column()
  sistema_operativo: string;

  @Field()
  @Column()
  tipo_problema: string;

  @Field()
  @Column()
  prioridad: string;

  @Field()
  @Column({ type: 'date' })
  fecha_problema: string;

  @Field()
  @Column({ type: 'text' })
  descripcion_problema: string;

  @Field()
  @Column({ type: 'text' })
  acciones_realizadas: string;

  @Field()
  @CreateDateColumn()
  fecha_creacion: Date;
}