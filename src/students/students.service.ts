/* eslint-disable prettier/prettier */
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class StudentsService {
    private students = [
        {id:1, name: 'Ali', age: 20},
        {id:2, name: 'Awais', age: 30},
        {id:3, name: 'Umer', age: 25},
    ]

    // GET 
    getAllStudents() {
        return this.students
    }

    //Get User From id
    
    getStudentByID(id:number) {
        const student = this.students.find((s) => s.id === id)
        return student
    }

    // POST 
    createUser(data:{name:string,age:number}) {
        const newStd = {
            id: Date.now(),
            ...data
        }
        console.log(newStd)
        this.students.push(newStd)
        return newStd
    }

    // PUT
    updateUser(id: number,data:{name:string,age:number}) {
        const index = this.students.findIndex((s)=> s.id === id)
        if (index === -1)  throw new  NotFoundException('Student not found')
        this.students[index] = { id, ...data }
        return this.students[index]
   
    }

    //Patch
    patch(id: number, data: Partial<{ name: string, age: number }>) {
            const student= this.getStudentByID(id)
        Object.assign(student, data)
        return student
    }

//Delete
    deleteStd(id: number) {
     const index = this.students.findIndex((s)=> s.id === id)
        if (index === -1) throw new NotFoundException('Student not found')
        const deleted = this.students.splice(index, 1)
        return deleted[0]
}
}
