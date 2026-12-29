import { TResponseRedux } from "../../../../types";
import { baseApi } from "../../../api/baseApi";

const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMe: builder.query({
      query: () => {
        return {
          url: `/users/me`,
          method: "GET",
        };
      },
      providesTags: ["users"],
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      transformResponse: (response: TResponseRedux<any>) => {
        return {
          data: response.data,
        };
      },
    }),

    // FormData body: the browser sets the multipart boundary itself
    updateMyProfile: builder.mutation({
      query: (formData: FormData) => ({
        url: `/users/me`,
        method: "PATCH",
        body: formData,
      }),
      invalidatesTags: ["users"],
    }),
  }),
});

export const { useGetMeQuery, useUpdateMyProfileMutation } = userApi;
