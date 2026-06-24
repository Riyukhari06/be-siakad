import { Controller, Get, Post, Body, Param, Delete, Put, ValidationPipe, UsePipes } from '@nestjs/common';
import { MatakuliahService } from './matakuliah.service';
import { CreateMataKuliahDto } from './dto/create-matakuliah.dto';
import { UpdateMataKuliahDto } from './dto/update-matakuliah.dto';

@Controller('matakuliah')
export class MatakuliahController {
  constructor(private readonly matakuliahService: MatakuliahService) {}

  @Post()
  @UsePipes(new ValidationPipe({ transform: true })) // Aktifin validasi DTO dari class-validator
  create(@Body() createMataKuliahDto: CreateMataKuliahDto) {
    return this.matakuliahService.create(createMataKuliahDto);
  }

  @Get()
  findAll() {
    return this.matakuliahService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.matakuliahService.findOne(id);
  }

  @Put(':id')
  @UsePipes(new ValidationPipe({ transform: true }))
  update(@Param('id') id: string, @Body() updateMataKuliahDto: UpdateMataKuliahDto) {
    return this.matakuliahService.update(id, updateMataKuliahDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.matakuliahService.remove(id);
  }
}