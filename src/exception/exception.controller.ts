/* eslint-disable prettier/prettier */
import { Controller, Get, Param, ParseIntPipe, UseFilters } from '@nestjs/common';
import { HttpExceptionFilter } from 'src/filters/http-exception/http-exception.filter';

@Controller('exception')
@UseFilters(HttpExceptionFilter)
export class ExceptionController {
    @Get('hello/:id')
    getUser(@Param('id', ParseIntPipe) id: number) {
        return `Here is your ${id}`
    }
}
