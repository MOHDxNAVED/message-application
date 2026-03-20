import { Body, Controller, Get, NotFoundException, Param, Post } from '@nestjs/common';
import { createMessagesDto } from './dtos/create-message.dto';
import { MessageService } from './messages.services';

@Controller('messages')
export class MessagesController {
    
    constructor(private readonly messagesSer:MessageService){
        
    }
    @Get()
    listMessages(){
        return this.messagesSer.findAll();

    }

    @Post()
    createMessages(@Body() dto:createMessagesDto){
        return this.messagesSer.create(dto.content)
    }

    @Get(":id")
    async getMessages(@Param('id') id:any){
        const msg=await this.messagesSer.findOne(id);
        if(!msg){
            throw new NotFoundException('message not Found')
        }
        return msg;
    }
}
