import { IsBoolean, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateTarefaDto {
  @IsString({ message: 'O título deve ser um texto.' })
  @IsNotEmpty({ message: 'O título é obrigatório.' })
  @MaxLength(100, { message: 'O título deve ter no máximo 100 caracteres.' })
  titulo: string;

  @IsOptional()
  @IsString({ message: 'A descrição deve ser um texto.' })
  descricao?: string;

  @IsOptional()
  @IsBoolean({ message: 'concluida deve ser verdadeiro ou falso.' })
  concluida?: boolean;
}
