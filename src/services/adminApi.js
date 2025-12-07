// src/services/adminApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const baseQuery = fetchBaseQuery({
  baseUrl: 'http://localhost:5000/api/admin',
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.token;
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

export const adminApi = createApi({
  reducerPath: 'adminApi',
  baseQuery,
  tagTypes: ['Course', 'User', 'Enrollment'],
  endpoints: (builder) => ({
    // دوره‌ها
    getAdminCourses: builder.query({ query: () => '/courses', providesTags: ['Course'] }),
    deleteCourse: builder.mutation({ query: (id) => ({ url: `/courses/${id}`, method: 'DELETE' }), invalidatesTags: ['Course'] }),
    createCourse: builder.mutation({ query: (data) => ({ url: '/courses', method: 'POST', body: data }), invalidatesTags: ['Course'] }),
    updateCourse: builder.mutation({ query: ({ id, ...data }) => ({ url: `/courses/${id}`, method: 'PATCH', body: data }), invalidatesTags: ['Course'] }),

    // کاربران
    getUsers: builder.query({ query: () => '/users', providesTags: ['User'] }),
    deleteUser: builder.mutation({ query: (id) => ({ url: `/users/${id}`, method: 'DELETE' }), invalidatesTags: ['User'] }),
    updateUser: builder.mutation({ query: ({ id, ...data }) => ({ url: `/users/${id}`, method: 'PATCH', body: data }), invalidatesTags: ['User'] }),

    // درخواست‌های ثبت‌نام
    getEnrollments: builder.query({ query: () => '/enrollments', providesTags: ['Enrollment'] }),
    updateEnrollmentStatus: builder.mutation({
      query: ({ id, status }) => ({ url: `/enrollments/${id}`, method: 'PATCH', body: { status } }),
      invalidatesTags: ['Enrollment'],
    }),
  }),
});

export const {
  useGetAdminCoursesQuery,
  useDeleteCourseMutation,
  useCreateCourseMutation,
  useUpdateCourseMutation,
  useGetUsersQuery,
  useDeleteUserMutation,
  useUpdateUserMutation,
  useGetEnrollmentsQuery,
  useUpdateEnrollmentStatusMutation,
} = adminApi;