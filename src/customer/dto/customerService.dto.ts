/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { IsInt, IsString } from "class-validator";
export class CustomerServiceDto {
    @IsString()
    name: string;
    @IsInt()
    age:number
}