import { TResponseRedux } from "../../../../types";
import { baseApi } from "../../../api/baseApi";

const dashboardStatsAPI = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getAllDFDashboardStats: builder.query({
            query: () => {
                return {
                    url: `/df/dashboard/stats`,
                    method: "GET",
                };
            },
            providesTags: ["dashboardStats"],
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
    useGetAllDFDashboardStatsQuery
} = dashboardStatsAPI