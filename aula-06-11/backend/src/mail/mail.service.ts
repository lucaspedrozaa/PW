import { Injectable } from '@nestjs/common';
import { Resend } from 'resend';

@Injectable()
export class MailService {
  private resend?: Resend;

  private getClient(): Resend | null {
    if (!process.env.RESEND_API_KEY) return null;
    this.resend ??= new Resend(process.env.RESEND_API_KEY);
    return this.resend;
  }

  async tarefaCriada(para: string, titulo: string) {
    const resend = this.getClient();
    if (!resend) {
      console.warn('RESEND_API_KEY ausente: e-mail não enviado.');
      return;
    }
    const { error } = await resend.emails.send({
      from: process.env.MAIL_FROM ?? 'Tarefas <onboarding@resend.dev>',
      to: para,
      subject: 'Nova tarefa criada',
      html: `<p>Sua tarefa <b>${titulo}</b> foi criada.</p>`,
    });
    if (error) throw new Error(error.message);
  }
}
