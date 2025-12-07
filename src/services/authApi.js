// src/services/authApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:5000/api',
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth.token;
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    register: builder.mutation({
      query: (credentials) => ({
        url: '/auth/register',
        method: 'POST',
        body: credentials,
      }),
    }),
    login: builder.mutation({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),
    enrollInCourse: builder.mutation({
      query: (courseId) => ({
        url: '/user/enroll',
        method: 'POST',
        body: { courseId },
      }),
    }),
    getMyCourses: builder.query({
      query: () => '/user/my-courses',
    }),
    cancelEnrollment: builder.mutation({
      query: (courseId) => ({
        url: `/user/enroll/${courseId}`,
        method: 'DELETE',
      }),
      // بهینه‌سازی: بعد از حذف، کش رو آپدیت کنه
      invalidatesTags: ['MyCourses'],
    }),
  }),
});

export const {
  useRegisterMutation,
  useLoginMutation,
  useEnrollInCourseMutation,
  useGetMyCoursesQuery,
  useCancelEnrollmentMutation,
} = authApi;