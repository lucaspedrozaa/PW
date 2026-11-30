import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProjetoDto } from './dto/create-projeto.dto';
import { UpdateProjetoDto } from './dto/update-projeto.dto';
import { Projeto } from './entities/projeto.entity';

@Injectable()
export class ProjetosService {
  // "Banco de dados" em memória: some quando o servidor reinicia.
  private projetos: Projeto[] = [
    { id: 1, nome: 'Faculdade', descricao: 'Trabalhos e estudos', cor: 'azul' },
    { id: 2, nome: 'Casa', cor: 'verde' },
  ];
  private proximoId = 3;

  findAll(): Projeto[] {
    return this.projetos;
  }

  findOne(id: number): Projeto {
    const projeto = this.projetos.find((p) => p.id === id);
    if (!projeto) {
      throw new NotFoundException('Projeto não encontrado');
    }
    return projeto;
  }

  create(dto: CreateProjetoDto): Projeto {
    const projeto: Projeto = { id: this.proximoId++, ...dto };
    this.projetos.push(projeto);
    return projeto;
  }

  update(id: number, dto: UpdateProjetoDto): Projeto {
    const projeto = this.findOne(id); // lança 404 se não existir
    Object.assign(projeto, dto);
    return projeto;
  }

  remove(id: number): void {
    const projeto = this.findOne(id); // lança 404 se não existir
    this.projetos = this.projetos.filter((p) => p.id !== projeto.id);
  }
}