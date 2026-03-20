import { InputType, Field } from '@nestjs/graphql';
import { IsString, IsEmail, IsNotEmpty, MaxLength, IsDateString } from 'class-validator';

@InputType()
export class CreateTicketInput {
  @Field()
  @IsString()
  @IsNotEmpty({ message: 'El ID de usuario es obligatorio' })
  id_usuario: string;

  @Field()
  @IsString()
  @IsNotEmpty({ message: 'El nombre de usuario es obligatorio' })
  nombre_usuario: string;

  @Field()
  @IsEmail({}, { message: 'Debe proporcionar un correo electrónico válido' })
  @IsNotEmpty()
  correo: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  telefono: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  empresa: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  producto: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  version_producto: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  sistema_operativo: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  tipo_problema: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  prioridad: string;

  @Field()
  @IsDateString({}, { message: 'La fecha del problema debe ser una fecha válida (ISO 8601)' })
  @IsNotEmpty()
  fecha_problema: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  @MaxLength(1000, { message: 'La descripción es muy larga. Máximo 1000 caracteres.' })
  descripcion_problema: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  @MaxLength(1000, { message: 'El texto de acciones realizadas es muy largo.' })
  acciones_realizadas: string;
}