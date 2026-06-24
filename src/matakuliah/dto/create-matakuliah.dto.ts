import { IsString, IsNumber, Min, IsNotEmpty } from 'class-validator';

export class CreateMataKuliahDto {
  @IsString()
  @IsNotEmpty()
  kode!: string;

  @IsString()
  @IsNotEmpty()
  nama!: string;

  @IsNumber()
  @Min(1, { message: 'SKS minimal 1 harap di isi' })
  sks!: number;

  @IsString()
  @IsNotEmpty()
  semester!: string;

  @IsString()
  @IsNotEmpty()
  jurusan!: string;
}