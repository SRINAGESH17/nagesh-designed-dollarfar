import { Calendar, Users } from "lucide-react";
import DashboardStatsSkeleton from "../../../../components/UI/LoadingSkeletons/DashboardStatsSkeleton";
import { useGetAllContactFormSubmissionsQuery } from "../../../../redux/features/APIEndpoints/RH/RHContactFormApi";
import moment from "moment";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { TableColumn } from "react-data-table-component";
import DataTableBase from "../../../../components/DataTableBase";

interface TContactForm {
    _id?: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    createdAt: string;
};

export default function RHContactSubmissions(): JSX.Element {

    const [currentPage, setCurrentPage] = useState<number>(1);
    const [limit, setLimit] = useState<number>(10);
    const [paginationFields, setPaginationFields] = useState({
        totalRecords: 0,
    });

    const { pathname } = useLocation();

    const adminPlatform = pathname === "/dashboard/contact-submissions" ? "Dollarfar" : "RetireHow";

    const { data, isLoading } = useGetAllContactFormSubmissionsQuery({ platform: adminPlatform, page: currentPage, limit });

    const contactFormSubmissionsListData: TContactForm[] = data?.data?.result ?? [];

    const totalSubmissions = contactFormSubmissionsListData?.length;
    const todaySubmissions = contactFormSubmissionsListData?.filter((item) => moment(item?.createdAt).isSame(moment(), "day"))?.length;
    const thisWeekRequests = contactFormSubmissionsListData?.filter((item) => moment(item?.createdAt).isSame(moment(), "week"))?.length;

    const columns: TableColumn<TContactForm>[] = [
        {
            name: "S.No",
            cell: (_row, i) => ((currentPage - 1) * limit) + i + 1,
            center: true,
            width: "100px"
        },
        {
            name: "Name",
            cell: (row) => (
                <p className="w-full text-center truncate" title={row?.name}>{row?.name}</p>
            ),
            center: true,
            width: "180px"
        },
        {
            name: "Email",
            cell: (row) => (
                <p className="w-full truncate text-center" title={row?.email}>{row?.email}</p>
            ),
            center: true,
            width: "250px"
        },
        {
            name: "Message",
            cell: (row) => (
                <p className="w-full truncate text-center" title={row?.message}>{row?.message}</p>
            ),
            center: true,
            width: "200px"
        },
        {
            name: "Subject",
            cell: (row) => (
                <p className="w-full truncate text-center" title={row?.subject}>{row?.subject}</p>
            ),
            center: true,
            width: "250px"
        }, {
            name: "Submitted At",
            cell: (row) => (
                <p className="w-full truncate text-center">{moment(row?.createdAt).format("DD/MM/YYYY")}</p>
            ),
            center: true,
            // width: "150px"
        },
    ];

    const handlePageChange = (page: number): void => {
        setCurrentPage(page);
    };

    const handlePerRowsChange = (
        newPerPage: number,
        page: number,
    ): void => {
        setLimit(newPerPage);
        setCurrentPage(page);
    };

    useEffect(() => {
        if (data) {
            setPaginationFields({
                totalRecords: data?.data?.pagination?.total,
            });
        };
    }, [data]);

    return (
        <main>
            {/* Summary Statistics Section */}
            <div className="mb-8">
                {isLoading ? (
                    <DashboardStatsSkeleton numOfCards={3} />
                ) : (
                    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 border border-gray-200 dark:border-gray-700">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                        Total Submissions
                                    </p>
                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                        {totalSubmissions ?? 0}
                                    </p>
                                </div>
                                <div className="bg-blue-100 dark:bg-blue-900/20 p-3 rounded-full">
                                    <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                                </div>
                            </div>
                        </div>

                        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 border border-gray-200 dark:border-gray-700">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                        Today's Submissions
                                    </p>
                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                        {todaySubmissions ?? 0}
                                    </p>
                                </div>
                                <div className="bg-orange-100 dark:bg-orange-900/20 p-3 rounded-full">
                                    <Calendar className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                                </div>
                            </div>
                        </div>

                        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 border border-gray-200 dark:border-gray-700">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                        This Week
                                    </p>
                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                        {thisWeekRequests ?? 0}
                                    </p>
                                </div>
                                <div className="bg-purple-100 dark:bg-purple-900/20 p-3 rounded-full">
                                    <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                                </div>
                            </div>
                        </div>
                    </section>
                )}
            </div>
            <div className="space-y-6">
                <h1 className="text-[1.5rem] font-semibold mb-2 text-gray-900 dark:text-white">
                    Contact Form Submissions
                </h1>
                <DataTableBase
                    columns={columns}
                    data={contactFormSubmissionsListData ?? []}
                    progressPending={isLoading}
                    paginationPerPage={limit}
                    paginationTotalRows={paginationFields?.totalRecords}
                    onChangePage={handlePageChange}
                    onChangeRowsPerPage={handlePerRowsChange}
                />
            </div>
        </main>
    );
};
