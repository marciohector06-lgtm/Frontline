import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("E-mail inválido"),
  password: z.string().min(1, "Informe sua senha"),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const cadastroSchema = z
  .object({
    name: z.string().min(2, "Informe seu nome completo"),
    email: z.string().email("E-mail inválido"),
    password: z.string().min(8, "A senha deve ter no mínimo 8 caracteres"),
    confirmPassword: z.string().min(1, "Confirme sua senha"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não coincidem",
    path: ["confirmPassword"],
  });

export type CadastroInput = z.infer<typeof cadastroSchema>;

export const recuperarSenhaSchema = z.object({
  email: z.string().email("E-mail inválido"),
});

export type RecuperarSenhaInput = z.infer<typeof recuperarSenhaSchema>;

export const updatePerfilSchema = z.object({
  name: z.string().min(2, "Informe seu nome completo"),
  avatarUrl: z.union([z.literal(""), z.string().url("URL inválida")]),
});

export type UpdatePerfilInput = z.infer<typeof updatePerfilSchema>;

export const ticketSuporteSchema = z.object({
  assunto: z.string().min(3, "Informe um assunto"),
  mensagem: z.string().min(10, "Descreva melhor o seu problema"),
});

export type TicketSuporteInput = z.infer<typeof ticketSuporteSchema>;

export const contatoSchema = z.object({
  nome: z.string().min(2, "Informe seu nome completo"),
  email: z.string().email("E-mail inválido"),
  assunto: z.string().min(3, "Informe um assunto"),
  mensagem: z.string().min(10, "Descreva melhor sua mensagem"),
});

export type ContatoInput = z.infer<typeof contatoSchema>;

export const corrigirTentativaSchema = z.object({
  tentativaId: z.string().min(1),
  nota: z.number().int().min(0, "A nota mínima é 0").max(100, "A nota máxima é 100"),
});

export type CorrigirTentativaInput = z.infer<typeof corrigirTentativaSchema>;
