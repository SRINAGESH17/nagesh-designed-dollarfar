import { TResponseRedux } from "../../../../types";
import { baseApi } from "../../../api/baseApi";

const RHConsultationSessionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    bookRHConsultationSessoin: builder.mutation({
      query: (data) => ({
        url: "/rh-consultation-session/book",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["RHConsultationSession"],
    }),

    getAllRHConsultationSessoins: builder.query({
      query: () => {
        return {
          url: `/rh-consultation-session/scheduled`,
          method: "GET",
        };
      },
      providesTags: ["RHConsultationSession"],
      transformResponse: (response: TResponseRedux<any>) => {
        return {
          data: response.data,
        };
      },
    }),
    getRHConsultationSessoinDetails: builder.query({
      query: (sessionId) => {
        return {
          url: `rh-consultation-session/scheduled/${sessionId}`,
          method: "GET",
        };
      },
      providesTags: ["RHConsultationSession"],
      transformResponse: (response: TResponseRedux<any>) => {
        return {
          data: response.data,
        };
      },
    }),
  }),
});

export const {
  useGetAllRHConsultationSessoinsQuery,
  useBookRHConsultationSessoinMutation,
  useGetRHConsultationSessoinDetailsQuery,
} = RHConsultationSessionApi;
