import { Module } from '@nestjs/common';
import { MessagesController } from './messages.controller';
import { MessageService } from './messages.services';
import { MessagesRepositry } from './messages.Repositry';

@Module({
  controllers: [MessagesController],
  providers:[MessageService,MessagesRepositry]
})
export class MessagesModule {}
