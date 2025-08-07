/* eslint-disable prettier/prettier */
import { Controller, Get, UseGuards } from '@nestjs/common';
import { Roles } from 'src/guards/roles/roles.decorators';
import { Role } from 'src/guards/roles/roles.enums';
import { RolesGuard } from 'src/guards/roles/roles.guard';

@Controller('user-role')
export class UserRoleController {
    @Get('admin')
    @UseGuards(RolesGuard)
    @Roles(Role.Admin)
    getAdmin() {
        return {message: `Only Admin access`}
    }

    @Get()
    getUser() {
        return{message: `Anyone can access`}
    }
}
