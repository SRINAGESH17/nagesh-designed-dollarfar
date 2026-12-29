import { TResponseRedux } from "../../../../types";
import { baseApi } from "../../../api/baseApi";

const RHContactFormApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getAllContactFormSubmissions: builder.query({
            query: ({ platform, page = 1, limit = 10 }) => {
                return {
                    url: `/contact-form-submissions`,
                    method: "GET",
                    params: {
                        platform,
                        page,
                        limit
                    },
                };
            },
            providesTags: ["contactFormSubmissions"],
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            transformResponse: (response: TResponseRedux<any>) => {
                return {
                    data: response.data,
                };
            },
        })
    }),
});

export const {
    useGetAllContactFormSubmissionsQuery
} = RHContactFormApi;