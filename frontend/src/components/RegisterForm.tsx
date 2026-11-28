import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { useRegisterUserMutation } from '../api/baseApi';
import type { AuthFormValues } from '../api/baseApi';

export function RegisterForm() {
  const { register, handleSubmit, setError, formState: { errors }, reset } = useForm<AuthFormValues>({
    mode: 'onChange',
    defaultValues: { email: '', password: '' },
  });
  const [registerUser, { isLoading }] = useRegisterUserMutation();
  const [message, setMessage] = useState('');

  async function onSubmit(data: AuthFormValues) {
    setMessage('');
    try {
      await registerUser(data).unwrap();
      reset();
      setMessage('Реєстрація успішна');
    } catch (error) {
      const status = error && typeof error === 'object' && 'status' in error ? error.status : undefined;
      let message = 'Не вдалося зареєструватися';

      if (status === 409) {
        message = 'Цей email вже зайнятий';
      } else if (status === 'FETCH_ERROR' || status === 'TIMEOUT_ERROR') {
        message = 'Помилка мережі. Спробуйте ще раз';
      }

      setError('root', { message });
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <h2>Реєстрація</h2>
      <input id="register-email" type="email" placeholder="email" aria-label="Email для реєстрації" {...register('email', {
        required: 'Введіть email',
        maxLength: { value: 254, message: 'Email має містити не більше 254 символів' },
        pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Введіть коректний email' },
      })} />
      {errors.email && <p role="alert">{errors.email.message}</p>}
      <input id="register-password" type="password" placeholder="password" aria-label="Пароль для реєстрації" {...register('password', {
        required: 'Введіть пароль',
        minLength: { value: 8, message: 'Пароль має містити щонайменше 8 символів' },
      })} />
      {errors.password && <p role="alert">{errors.password.message}</p>}
      <button type="submit" disabled={isLoading}>Зареєструватися</button>
      {errors.root && <p role="alert">{errors.root.message}</p>}
      {message && <p role="status">{message}</p>}
    </form>
  );
}
