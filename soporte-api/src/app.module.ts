import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TicketModule } from './soporte/ticket.module';
import { join } from 'path';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'), 
    }),

    TypeOrmModule.forRoot({
      type: 'mariadb',
      host: 'localhost', 
      port: 3306,
      username: 'root',
      password: 'qawsedrftg',
      database: 'soporte_db',
      autoLoadEntities: true,
      synchronize: true,
    }),

    TicketModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}