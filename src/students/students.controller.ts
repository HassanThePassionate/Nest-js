/* eslint-disable prettier/prettier */
import { Body, Controller, Delete, Get, Param, Patch, Post, Put } from '@nestjs/common';
import { StudentsService } from './students.service';

@Controller('students')
export class StudentsController {
    constructor(private readonly studentService: StudentsService) {}

    @Get()
    getAllUsers() {
        return this.studentService.getAllStudents()
    }
       @Get(':id')
    getUserById(@Param('id') id: string) {
        return this.studentService.getStudentByID(Number(id))
    }
       @Post()
       AddStudent(@Body() body: { name: string, age: number }) {
        return this.studentService.createUser(body)
    }
    @Put(':id')
    UpdateUser(@Param('id') id:string , @Body() data: { name: string, age: number }) {
        return this.studentService.updateUser(Number(id), data)
    }
        @Patch(':id')
        patchUser(@Param('id') id: string, @Body() data: Partial<{ name: string, age:number}>) {
        return this.studentService.patch(Number(id), data)
    }
    @Delete(':id')
    deleteUser(@Param('id') id:string) {
        return this.studentService.deleteStd(Number(id))
    }
}
