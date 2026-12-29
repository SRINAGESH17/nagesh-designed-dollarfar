import { Calendar, Users } from "lucide-react";
import DashboardStatsSkeleton from "../../../../components/UI/LoadingSkeletons/DashboardStatsSkeleton";
import { useEffect, useState } from "react";
import { useFetchAllFreePocFitCallsQuery } from "../../../../redux/features/APIEndpoints/RH/RHFreePOCFitApi";
import { Icon } from "@iconify/react";
import { convertUTCToTimeZone } from "../../admin.utils";
import { Link } from "react-router-dom";
import RHCancelFreePOCFitCallModal from "./RHCancelFreePOCFitCallModal";
import { TableColumn } from "react-data-table-component";
import DataTableBase from "../../../../components/DataTableBase";
import Select, { SingleValue } from "react-select";
import { reactSelectCustomStyles } from "../../../../shared/customStyles";

export interface IFreePOCFitCall {
    _id: string;
    fullName: string;
    email: string;
    mobileNumber: string;
    country: string;
    state: string;
    discussionTopic: string;
    slot: Date | string;
    user_TZ: string;
    userTZ_IANA: string;
    consultant_TZ: string;
    consultantTZ_IANA: string;
    sessionDuration: number;
    status: 'scheduled' | "completed" | "cancelled" | "no-show";
    meetingLink?: string;
    isDeleted: boolean;
    createdAt?: Date;
    updatedAt?: Date;
    region?: string;
    cancelledBy?: string;
    cancelReason?: string;
    rescheduledReason?: string;
};

type SelectOption = {
    label: string;
    value: string;
};

const statusOptions: SelectOption[] = [
    { label: "All", value: "all" },
    { label: "Scheduled", value: "scheduled" },
    { label: "Completed", value: "completed" },
    { label: "Cancelled", value: "cancelled" },
];

export const sessionStatusStyles: Record<string, string> = {
    scheduled: "bg-green-100 text-green-800",
    completed: "bg-gray-200 text-gray-800",
    cancelled: "bg-rose-100 text-rose-800",
    used: "bg-gray-100 text-gray-800",
};

export default function RHFreePOCFitCalls(): JSX.Element {

    const [isCancelMeetModal, setIsCancelMeetModal] = useState(false);
    const [cancelMeetId, setCancelMeetId] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [limit, setLimit] = useState<number>(10);
    const [paginationFields, setPaginationFields] = useState({
        totalRecords: 0
    });
    const [selectedStatus, setSelectedStatus] = useState<SelectOption | null>(null);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, []);

    const { data: freePOCFitCalls, isLoading } = useFetchAllFreePocFitCallsQuery(
        {
            page: currentPage,
            limit,
            status: selectedStatus?.value,
        },
        {
            refetchOnMountOrArgChange: true,
        }
    );

    const handleCancelMeetModal = (id: string | null) => {
        setIsCancelMeetModal(true);
        setCancelMeetId(id);
    };

    const columns: TableColumn<IFreePOCFitCall>[] = [
        {
            name: "S.No",
            cell: (_row, index) =>
                (Number(currentPage) - 1) * Number(limit) + index + 1,
            center: true,
            width: "80px",
        },
        {
            name: "Client",
            cell: (row) => (
                <p className="w-full truncate text-center" title={row?.fullName}>{row?.fullName}</p>
            ),
            center: true,
            width: "180px",
        },
        {
            name: "Email",
            cell: (row) => (
                <p className="w-full truncate text-center" title={row?.email}>{row?.email}</p>
            ),
            center: true,
            width: "240px",
        },
        {
            name: "Mobile",
            cell: (row) => row.mobileNumber,
            center: true,
            width: "150px",
        },
        {
            name: "Discussion Topic",
            cell: (row) => (
                <span title={row.discussionTopic} className="w-full truncate text-center">
                    {row.discussionTopic}
                </span>
            ),
            width: "200px",
            center: true
        },
        {
            name: "Consultant Time",
            cell: (row) => (
                <div className="text-sm leading-5">
                    {convertUTCToTimeZone(
                        row.slot,
                        row.consultantTZ_IANA,
                    )}
                </div>
            ),
            center: true,
            width: "220px",
        },
        {
            name: "Client Time",
            cell: (row) => (
                <div className="text-sm leading-5">
                    {convertUTCToTimeZone(
                        row.slot,
                        row.userTZ_IANA,
                    )}
                </div>
            ),
            center: true,
            width: "220px",
        },
        {
            name: "Status",
            cell: (row) => {
                return (
                    <div
                        className={`px-3 py-1.5 rounded-lg border ${sessionStatusStyles[row?.status?.toLowerCase() ?? ""] ??
                            "bg-gray-100 text-gray-800"
                            }`}
                    >
                        <span className="font-medium capitalize">
                            {row?.status || "Not specified"}
                        </span>
                    </div>
                )
            },
            center: true,
            width: "130px",
        },
        {
            name: "Actions",
            cell: (row) => (
                <div className="flex items-center gap-2">
                    {/* View */}
                    <Link
                        to={`${row._id}`}
                        className="flex h-9 w-9 items-center justify-center rounded-md border border-gray-300 hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-700 transition"
                        title="View"
                    >
                        <Icon
                            icon="mdi:eye-outline"
                            className="text-lg text-blue-600"
                        />
                    </Link>

                    {/* Reschedule */}
                    {row.status === "scheduled" && (
                        <Link
                            to={`reschedule/${row?._id}`}
                            className="flex h-9 w-9 items-center justify-center rounded-md border border-gray-300 hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-700 transition"
                            title="Reschedule"
                        >
                            <Icon
                                icon="mdi:calendar-edit"
                                className="text-lg text-amber-600"
                            />
                        </Link>
                    )}

                    {/* Cancel */}
                    {row.status === "scheduled" && (
                        <button
                            type="button"
                            onClick={() => handleCancelMeetModal(row._id)}
                            className="flex h-9 w-9 items-center justify-center rounded-md border border-gray-300 hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-700 transition"
                            title="Cancel"
                        >
                            <Icon
                                icon="mdi:calendar-remove"
                                className="text-lg text-red-600"
                            />
                        </button>
                    )}
                </div>
            ),
            center: true,
            width: "170px",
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

    const handleStatusChange = (value: SingleValue<SelectOption>) => {
        setSelectedStatus(value);
    };

    useEffect(() => {
        if (freePOCFitCalls) {
            setPaginationFields({
                totalRecords: freePOCFitCalls?.data?.pagination?.total
            });
        }
    }, [freePOCFitCalls]);

    return (
        <>
            <main className="flex flex-col gap-10">
                <div>
                    {isLoading ? (
                        <DashboardStatsSkeleton numOfCards={3} />
                    ) : (
                        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 border border-gray-200 dark:border-gray-700">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                            Total Calls
                                        </p>
                                        <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                            {freePOCFitCalls?.data?.summary?.totalFitCalls ?? 0}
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
                                            Today's Calls
                                        </p>
                                        <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                            {freePOCFitCalls?.data?.summary?.todaysCalls ?? 0}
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
                                            {freePOCFitCalls?.data?.summary?.thisWeekCalls ?? 0}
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
                <div className="flex flex-col gap-6">
                    <div className="flex items-start justify-between gap-4 flex-wrap px-4">
                        <h2 className="text-xl font-semibold">POC Fit Calls List</h2>
                        <Select
                            options={statusOptions}
                            isClearable
                            menuPortalTarget={document.body}
                            menuPosition="fixed"
                            styles={{
                                ...reactSelectCustomStyles,
                                menuPortal: (base) => ({
                                    ...base,
                                    zIndex: 9999,
                                }),
                            }}
                            isSearchable={false}
                            className="w-52"
                            placeholder="Select Status"
                            value={selectedStatus?.value ? selectedStatus : null}
                            onChange={handleStatusChange}
                        >
                        </Select>
                    </div>
                    <DataTableBase
                        columns={columns}
                        data={freePOCFitCalls?.data?.calls ?? []}
                        progressPending={isLoading}
                        paginationPerPage={limit}
                        paginationTotalRows={paginationFields?.totalRecords}
                        onChangePage={handlePageChange}
                        onChangeRowsPerPage={handlePerRowsChange}
                    />
                </div>
            </main>
            {isCancelMeetModal && (
                <RHCancelFreePOCFitCallModal
                    setIsCancelMeetModal={setIsCancelMeetModal}
                    cancelMeetId={cancelMeetId}
                    setCancelMeetId={setCancelMeetId}
                />
            )}
        </>
    );
};
