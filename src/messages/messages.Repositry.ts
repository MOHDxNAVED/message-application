import { Injectable } from "@nestjs/common";
import { readFile,writeFile } from "fs/promises";


export class MessagesRepositry{
    async findAll(){
        const contents=await readFile('messages.json','utf-8');
        const message=JSON.parse(contents);
        return message;

    }

    async findOne(id:string){
        const contents=await readFile('messages.json','utf-8');
        const message=JSON.parse(contents);
        return message[id];

    }

    async create(content:string){
        const contents=await readFile('messages.json','utf-8');
        const messages=JSON.parse(contents);
        const id =Math.floor(Math.random()*999);
        messages[id]={id,content};
        await writeFile('messages.json',JSON.stringify(messages));
        return messages[id]

    }
}