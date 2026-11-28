import { useForm } from 'react-hook-form';
import { useLoginUserMutation } from '../api/baseApi';
import type { AuthFormValues } from '../api/baseApi';

export function LoginForm() {
  const { register, handleSubmit, setError, formState: { errors } } = useForm<AuthFormValues>({
    mode: 'onChange',
    defaultValues: { email: '', password: '' },
  });
  const [loginUser, { isLoading }] = useLoginUserMutation();

  async function onSubmit(data: AuthFormValues) {
    try {
      await loginUser(data).unwrap();
    } catch (error) {
      const status = error && typeof error === 'object' && 'status' in error ? error.status : undefined;
      let message = 'Не вдалося авторизуватися';

      if (status === 401) {
        message = 'Неправильний email або пароль';
      } else if (status === 'FETCH_ERROR' || status === 'TIMEOUT_ERROR') {
        message = 'Помилка мережі. Спробуйте ще раз';
      }

      setError('root', { message });
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <h2>Авторизація</h2>
      <input id="login-email" type="email" placeholder="email" aria-label="Email для авторизації" {...register('email', {
        required: 'Введіть email',
        maxLength: { value: 254, message: 'Email має містити не більше 254 символів' },
        pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Введіть коректний email' },
      })} />
      {errors.email && <p role="alert">{errors.email.message}</p>}
      <input id="login-password" type="password" placeholder="password" aria-label="Пароль для авторизації" {...register('password', {
        required: 'Введіть пароль',
        minLength: { value: 8, message: 'Пароль має містити щонайменше 8 символів' },
      })} />
      {errors.password && <p role="alert">{errors.password.message}</p>}
      <button type="submit" disabled={isLoading}>Увійти</button>
      {errors.root && <p role="alert">{errors.root.message}</p>}
    </form>
  );
}
