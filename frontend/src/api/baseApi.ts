import { configureStore } from '@reduxjs/toolkit';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Post } from '../types/post';

export type AuthFormValues = {
  email: string;
  password: string;
};

type User = {
  id: number;
  email: string;
  name: string | null;
};

export const baseApi = createApi({
  reducerPath: 'forumApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api/' }),
  tagTypes: ['User'],
  endpoints: (builder) => ({
    getPosts: builder.query<Post[], void>({ query: () => 'posts' }),
    getMe: builder.query<User, void>({
      query: () => 'auth/me',
      providesTags: ['User'],
    }),
    registerUser: builder.mutation<User, AuthFormValues>({
      query: (data) => ({ url: 'auth/register', method: 'POST', body: data }),
    }),
    loginUser: builder.mutation<User, AuthFormValues>({
      query: (data) => ({ url: 'auth/login', method: 'POST', body: data }),
      invalidatesTags: (user) => user ? ['User'] : [],
    }),
  }),
});

export const { useRegisterUserMutation, useLoginUserMutation, useGetPostsQuery, useGetMeQuery } = baseApi;

export const store = configureStore({
  reducer: { [baseApi.reducerPath]: baseApi.reducer },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(baseApi.middleware),
});
