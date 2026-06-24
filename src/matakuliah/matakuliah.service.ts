import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMataKuliahDto } from './dto/create-matakuliah.dto';
import { UpdateMataKuliahDto } from './dto/update-matakuliah.dto';
import { MataKuliah } from './entities/matakuliah.entity';

@Injectable()
export class MatakuliahService {
  // Simulasi database sementara pake array
  private matkulDb: MataKuliah[] = []; 

  create(createMataKuliahDto: CreateMataKuliahDto) {
    const newMatkul: MataKuliah = {
      id: Date.now().toString(), // Bikin ID random dari timestamp
      ...createMataKuliahDto,
    };
    this.matkulDb.push(newMatkul);
    return {
      message: 'Berhasil nambah mata kuliah baru!',
      data: newMatkul
    };
  }

  findAll() {
    return {
      total: this.matkulDb.length,
      data: this.matkulDb
    };
  }

  findOne(id: string) {
    const matkul = this.matkulDb.find(item => item.id === id);
    if (!matkul) {
      // Custom error kalau datanya nggak ada
      throw new NotFoundException(`Waduh, matkul dengan ID ${id} nggak ketemu bro!`);
    }
    return matkul;
  }

  // 👇 INI FITUR EDIT (UPDATE) YANG ANTI-COPAS
  update(id: string, updateMataKuliahDto: UpdateMataKuliahDto) {
    const targetIndex = this.matkulDb.findIndex(item => item.id === id);
    
    if (targetIndex === -1) {
      throw new NotFoundException(`Gagal update: Matkul ID ${id} nggak ada di sistem. Cek lagi ID-nya!`);
    }

    // Timpa data lama dengan data baru
    this.matkulDb[targetIndex] = {
      ...this.matkulDb[targetIndex],
      ...updateMataKuliahDto,
    };

    return {
      message: 'Data mata kuliah berhasil di-update!',
      data: this.matkulDb[targetIndex]
    };
  }

  // 👇 INI FITUR HAPUS (DELETE) YANG ANTI-COPAS
  remove(id: string) {
    // Kita panggil findOne dulu buat ngecek datanya ada atau nggak
    // Kalau nggak ada, otomatis bakal lempar error dari findOne di atas
    const targetMatkul = this.findOne(id); 

    // Kalau ada, baru kita filter (hapus)
    this.matkulDb = this.matkulDb.filter(item => item.id !== id);

    return { 
      message: `Mantap, mata kuliah ${targetMatkul.nama} berhasil dihapus dari data!`,
      deletedId: id 
    };
  }
}