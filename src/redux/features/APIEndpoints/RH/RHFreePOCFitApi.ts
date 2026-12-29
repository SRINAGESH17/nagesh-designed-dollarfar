import { TResponseRedux } from "../../../../types";
import { baseApi } from "../../../api/baseApi";

const RHFreePOCFitApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        fetchAllFreePocFitCalls: builder.query({
            query: ({ page = 1, limit = 10, status = "" }) => {
                return {
                    url: `/free-poc-fit-call/get-all`,
                    method: "GET",
                    params: {
                        page,
                        limit,
                        status
                    }
                };
            },
            providesTags: ["getFreePOCFitCalls"],
            transformResponse: (response: TResponseRedux<any>) => {
                return {
                    data: response?.data,
                };
            },
        }),
        getSingleFreePOCFitCall: builder.query({
            query: (id) => {
                return {
                    url: `/free-poc-fit-call/get-by-id/${id}`,
                    method: "GET",
                };
            },
            providesTags: ["singleFreePOCFitCall"],
            transformResponse: (response: TResponseRedux<any>) => {
                return {
                    data: response?.data,
                };
            },
        }),
        rescheduleFreePOCFitCall: builder.mutation({
            query: ({ id, payload }) => ({
                url: `/free-poc-fit-call/admin-reschedule/${id}`,
                method: "PUT",
                body: payload,
            }),
            invalidatesTags: ({ id }) => [
                { type: "singleFreePOCFitCall", id },
                "getFreePOCFitCalls",
            ],
        }),
        cancelFreePOCFitCall: builder.mutation({
            query: ({ id, reason }) => ({
                url: `/free-poc-fit-call/admin-cancel/${id}`,
                method: "PATCH",
                body: { reason },
            }),
            invalidatesTags: ["getFreePOCFitCalls"],
        }),
        markFreePOCFitCallAsCompleted: builder.mutation({
            query: ({ id }) => ({
                url: `/free-poc-fit-call/admin-mark-as-completed/${id}`,
                method: "PATCH",
            }),
            invalidatesTags: ({ id }) => [
                { type: "singleFreePOCFitCall", id },
                "getFreePOCFitCalls",
            ],
        }),
    }),
});

export const {
    useFetchAllFreePocFitCallsQuery,
    useGetSingleFreePOCFitCallQuery,
    useRescheduleFreePOCFitCallMutation,
    useCancelFreePOCFitCallMutation,
    useMarkFreePOCFitCallAsCompletedMutation,
} = RHFreePOCFitApi;
