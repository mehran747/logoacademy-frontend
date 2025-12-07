// src/services/courseApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const courseApi = createApi({
  reducerPath: 'courseApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:5000/api',    
  }),
  tagTypes: ['Course'], // بعداً برای invalidate کردن کش
  endpoints: (builder) => ({
    getAllCourses: builder.query({
      query: () => '/courses',
      providesTags: ['Course'],
    }),
    getCourseById: builder.query({
      query: (id) => `/courses/${id}`,
      providesTags: (result, error, id) => [{ type: 'Course', id }],
    }),
  }),
});

// حتماً react رو داشته باشه!
export const { useGetAllCoursesQuery, useGetCourseByIdQuery } = courseApi;