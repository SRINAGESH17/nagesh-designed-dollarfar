import { TResponseRedux } from "../../../../types";
import { baseApi } from "../../../api/baseApi";

const RHPOCInterestApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createRHPOCInterest: builder.mutation({
      query: (data) => ({
        url: "/rh-poc-interest",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["POCInterest"],
    }),

    getAllRHPOCInterests: builder.query({
      query: ({ page, limit }) => {
        return {
          url: `/rh-poc-interest`,
          method: "GET",
          params: {
            page,
            limit
          }
        };
      },
      providesTags: ["POCInterest"],
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      transformResponse: (response: TResponseRedux<any>) => {
        return {
          data: response.data,
        };
      },
    }),
    getSingleRHPOCInterest: builder.query({
      query: (pocId) => {
        return {
          url: `/rh-poc-interest/${pocId}`,
          method: "GET",
        };
      },
      providesTags: ["POCInterest"],
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      transformResponse: (response: TResponseRedux<any>) => {
        return {
          data: response.data,
        };
      },
    }),
  }),
});

export const {
  useCreateRHPOCInterestMutation,
  useGetAllRHPOCInterestsQuery,
  useGetSingleRHPOCInterestQuery,
} = RHPOCInterestApi;
