import { TResponseRedux } from "../../../../types";
import { baseApi } from "../../../api/baseApi";

const POCFitApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createPOCFit: builder.mutation({
      query: (data) => ({
        url: "/poc-fit",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["POCFit"],
    }),

    getAllPOCFits: builder.query({
      query: () => {
        return {
          url: `/poc-fit`,
          method: "GET",
        };
      },
      providesTags: ["POCFit"],
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      transformResponse: (response: TResponseRedux<any>) => {
        return {
          data: response.data,
        };
      },
    }),
    getSinglePOCFit: builder.query({
      query: (pocFitId) => {
        return {
          url: `/poc-fit/${pocFitId}`,
          method: "GET",
        };
      },
      providesTags: ["POCFit"],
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
  useCreatePOCFitMutation,
  useGetAllPOCFitsQuery,
  useGetSinglePOCFitQuery,
} = POCFitApi;
