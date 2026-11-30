import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { randomUUID } from 'crypto';
import { extname } from 'path';

@Injectable()
export class StorageService {
  private client?: SupabaseClient;

  // Cliente criado sob demanda: sem as chaves, o app sobe normalmente.
  private getClient(): SupabaseClient {
    if (!this.client) {
      const url = process.env.SUPABASE_URL;
      const key = process.env.SUPABASE_SERVICE_KEY;
      if (!url || !key) {
        throw new InternalServerErrorException(
          'Supabase não configurado: defina SUPABASE_URL e SUPABASE_SERVICE_KEY no .env',
        );
      }
      this.client = createClient(url, key);
    }
    return this.client;
  }

  async enviar(arquivo: Express.Multer.File): Promise<string> {
    const supabase = this.getClient();
    const bucket = process.env.SUPABASE_BUCKET ?? 'anexos';
    // Nome aleatório: nunca confiar no nome original do arquivo.
    const caminho = `tarefas/${randomUUID()}${extname(arquivo.originalname)}`;

    const { error } = await supabase.storage
      .from(bucket)
      .upload(caminho, arquivo.buffer, { contentType: arquivo.mimetype });
    if (error) throw new InternalServerErrorException(error.message);

    const { data } = supabase.storage.from(bucket).getPublicUrl(caminho);
    return data.publicUrl;
  }
}
