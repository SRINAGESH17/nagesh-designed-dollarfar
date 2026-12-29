import { TResponseRedux } from "../../../../types";
import { baseApi } from "../../../api/baseApi";

const RHCandidateApplicationAPI = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        fetchMainAreas: builder.query({
            query: () => ({
                url: "/rh/candidate-applications/main-areas",
                method: "GET",
            }),
        }),
        fetchAllCandidateApplications: builder.query({
            query: ({ page = 1, limit = 10, searchInput = "", mainArea = "", status = "" }) => {
                return {
                    url: "/rh/candidate-applications/get-all-for-admin",
                    method: 'GET',
                    params: {
                        page,
                        limit,
                        searchInput,
                        mainArea,
                        status,
                    },
                }
            },
            providesTags: ["getAllCandidateApplications"],
            transformResponse: (response: TResponseRedux<any>) => {
                return {
                    data: response?.data,
                };
            },
        }),
        fetchCandidateApplicationById: builder.query({
            query: (id: string) => ({
                url: `/rh/candidate-applications/get-all-for-admin/${id}`,
                method: "GET",
            }),
            providesTags: ["singleCandidateApplication"],
        }),
        applyApplicationAction: builder.mutation({
            query: ({ id, ...payload }) => ({
                url: `/rh/candidate-applications/${id}/actions`,
                method: "POST",
                body: payload,
            }),
            invalidatesTags: ["singleCandidateApplication", "getAllCandidateApplications"],
        }),
        addApplicationInternalNote: builder.mutation({
            query: ({ id, note }) => ({
                url: `/rh/candidate-applications/${id}/internal-notes`,
                method: "POST",
                body: { note },
            }),
            invalidatesTags: ["singleCandidateApplication"],
        }),
        fetchApplicationFileUrl: builder.query({
            query: ({ fileKey, fileName }) => ({
                url: "/rh/candidate-applications/get-file-presigned-url",
                method: "GET",
                params: { fileKey, fileName },
            }),
            keepUnusedDataFor: 0,
        }),
    })
});

export const {
    useFetchMainAreasQuery,
    useFetchAllCandidateApplicationsQuery,
    useFetchCandidateApplicationByIdQuery,
    useApplyApplicationActionMutation,
    useAddApplicationInternalNoteMutation,
    useLazyFetchApplicationFileUrlQuery,
} = RHCandidateApplicationAPI;
