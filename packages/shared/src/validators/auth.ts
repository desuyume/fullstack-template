import { z } from 'zod'
import { LIMITS } from '../constants/limits'

export const registerSchema = z.object({
  name: z
    .string()
    .min(1, 'Имя обязательно')
    .max(LIMITS.NAME_MAX_LENGTH, `Максимум ${LIMITS.NAME_MAX_LENGTH} символов`),

  username: z
    .string()
    .min(LIMITS.USERNAME_MIN_LENGTH, `Минимум ${LIMITS.USERNAME_MIN_LENGTH} символа`)
    .max(LIMITS.USERNAME_MAX_LENGTH, `Максимум ${LIMITS.USERNAME_MAX_LENGTH} символов`)
    .regex(/^[a-z0-9_]+$/, 'Только латиница, цифры и _'),

  email: z.string().email('Некорректный email'),

  password: z
    .string()
    .min(8, 'Минимум 8 символов')
    .regex(/[A-Z]/, 'Минимум одна заглавная буква')
    .regex(/[0-9]/, 'Минимум одна цифра')
})

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
})

export type RegisterDto = z.infer<typeof registerSchema>
export type LoginDto = z.infer<typeof loginSchema>
