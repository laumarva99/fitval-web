import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { GymClass, User } from "./types";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL,
  }),
  tagTypes: ["Class"],
  endpoints: (builder) => ({
    getClasses: builder.query<GymClass[], string>({
      query: (activity) =>
        activity ? `/classes?activity:contains=${encodeURIComponent(activity)}` : "/classes",
      providesTags: ["Class"],
    }),
    getClass: builder.query<GymClass, string>({
      query: (id) => `/classes/${id}`,
      providesTags: ["Class"],
    }),

    getMe: builder.query<User, string>({
      query: (token) => `/users/${token.replace("token-fake-", "")}`,
      transformResponse: (response: User & { password: string }) => {
        const { password: _password, ...user } = response;
        return user;
      },
    }),
    // POST /users. json-server guarda lo que le mandes: el rol lo ponemos nosotros
    register: builder.mutation<User, { email: string; password: string }>({
      query: (body) => ({ url: "/users", method: "POST", body: { ...body, role: "member" } }),
    }),
  }),
});

export const {
  useGetClassesQuery,
  useGetClassQuery,
  useGetMeQuery,
  useLazyGetMeQuery,
  useRegisterMutation,
} = api;