import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { GymClass, NewGymClass, User } from "./types"; 
import type { RootState } from "./store"; 

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL,

    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.token; 
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Class"],
  endpoints: (builder) => ({
    getClasses: builder.query<GymClass[], string>({
      query: (activity) =>
        activity ? `/classes?activity=${encodeURIComponent(activity)}` : "/classes",
      providesTags: ["Class"],
    }),
    getClass: builder.query<GymClass, string>({
      query: (id) => `/classes/${id}`,
      providesTags: ["Class"],
    }),
     getMe: builder.query<User, string>({
      query: () => "/auth/me",
    }),
    register: builder.mutation<User, { email: string; password: string }>({
      query: (body) => ({ url: "/auth/register", method: "POST", body }),
    }),

    createClass: builder.mutation<GymClass, NewGymClass>({
      query: (newClass) => ({ url: "/classes", method: "POST", body: newClass }),
      invalidatesTags: ["Class"],
    }),
    
    deleteClass: builder.mutation<GymClass, number>({
      query: (id) => ({ url: `/classes/${id}`, method: "DELETE" }),
      invalidatesTags: ["Class"],
    }),
  }),
});

export const {
  useGetClassesQuery,
  useGetClassQuery,
  useGetMeQuery,
  useLazyGetMeQuery,
  useRegisterMutation,
  useCreateClassMutation, 
  useDeleteClassMutation, 
} = api;