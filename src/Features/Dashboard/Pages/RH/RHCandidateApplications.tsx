import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { TableColumn } from "react-data-table-component";
import moment from "moment";
import DataTableBase from "../../../../components/DataTableBase";
import RHApplicationStatusBadge from "../../Components/RHApplicationStatusBadge";
import { statusLabels, TCandidateApplication } from "../../types/rhCandidateApplication.type";
import { useFetchAllCandidateApplicationsQuery, useFetchMainAreasQuery } from "../../../../redux/features/APIEndpoints/RH/RHCandidateApplicationApi";
import useDebounce from "../../../../hooks/useDebounce";
import Select from "react-select";
import { reactSelectCustomStyles } from "../../../../shared/customStyles";
import { Calendar, Users } from "lucide-react";
import DashboardStatsSkeleton from "../../../../components/UI/LoadingSkeletons/DashboardStatsSkeleton";

export default function RHCandidateApplications(): JSX.Element {

    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState({ label: "", value: "" });
    const [mainArea, setMainArea] = useState({ label: "", value: "" });
    const [currentPage, setCurrentPage] = useState(1);
    const [limit, setLimit] = useState(10);

    const debouncedValue = useDebounce(search, 1000);

    const { data: totalData, isLoading } = useFetchAllCandidateApplicationsQuery({
        page: currentPage,
        limit,
        status: status?.value ?? "",
        mainArea: mainArea?.value ?? "",
        searchInput: debouncedValue,
    });

    const { data: mainAreasData } = useFetchMainAreasQuery(undefined);

    const mainAreaOptions: { value: string; label: string }[] = mainAreasData?.data ?? [];
    const applications: TCandidateApplication[] = totalData?.data?.allApplications ?? [];

    const columns: TableColumn<TCandidateApplication>[] = [
        {
            name: "S.No",
            cell: (_row, i) => (currentPage - 1) * limit + i + 1,
            center: true,
            width: "90px",
        },
        {
            name: "Reference",
            cell: (row) => <p className="w-full text-center font-semibold">{row.referenceNumber}</p>,
            center: true,
            width: "170px",
        },
        {
            name: "Name",
            cell: (row) => <p className="w-full text-center truncate" title={row.fullName}>{row.fullName}</p>,
            center: true,
            width: "180px",
        },
        {
            name: "Email",
            cell: (row) => <p className="w-full text-center truncate" title={row.email}>{row.email}</p>,
            center: true,
            width: "240px",
        },
        {
            name: "Main area",
            cell: (row) => {
                const label = mainAreaOptions.find((area) => area.value === row.mainArea)?.label ?? row.mainArea;
                return <p className="w-full text-center truncate" title={label}>{label}</p>;
            },
            center: true,
            width: "240px",
        },
        {
            name: "Role",
            cell: (row) => <p className="w-full text-center truncate capitalize" title={row.role}>{row.role || "-"}</p>,
            center: true,
            width: "200px",
        },
        {
            name: "Status",
            cell: (row) => <RHApplicationStatusBadge status={row.status} />,
            center: true,
            width: "170px",
        },
        {
            name: "Submitted",
            cell: (row) => <p className="w-full text-center">{moment(row.createdAt).format("DD/MM/YYYY")}</p>,
            center: true,
            width: "130px",
        },
        {
            name: "Action",
            cell: (row) => (
                <button
                    onClick={() => navigate(row._id)}
                    className="bg-teal-600 hover:bg-teal-700 text-white rounded-lg px-4 py-1.5 text-sm"
                >
                    View
                </button>
            ),
            center: true,
            width: "120px",
        },
    ];

    return (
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
                                        Total Applications
                                    </p>
                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                        {totalData?.data?.summary?.totalApplications ?? 0}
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
                                        Today's Applications
                                    </p>
                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                        {totalData?.data?.summary?.todayApplications ?? 0}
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
                                        {totalData?.data?.summary?.thisWeekApplications ?? 0}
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

            <section className="flex items-start justify-between gap-4 flex-wrap mb-6">
                <h1 className="text-xl font-semibold">Candidate Applications</h1>
                <div className="flex flex-wrap gap-3 items-center">
                    <input
                        value={search}
                        type="search"
                        onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                        placeholder="Search name, email or reference number"
                        className="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 w-80 outline-none placeholder:text-sm"
                    />
                    <Select
                        value={status?.value ? status : null}
                        onChange={(value) => { setStatus(value ?? { label: "", value: "" }); setCurrentPage(1); }}
                        styles={reactSelectCustomStyles}
                        placeholder="Select Status"
                        isClearable
                        className="w-52 shrink-0"
                        options={statusLabels}
                        menuPortalTarget={document.body}
                        menuPosition="fixed"
                        closeMenuOnScroll
                    />
                    <Select
                        value={mainArea?.value ? mainArea : null}
                        onChange={(value) => { setMainArea(value ?? { label: "", value: "" }); setCurrentPage(1); }}
                        className="w-64 shrink-0"
                        options={mainAreaOptions}
                        placeholder="Select Main Area"
                        isClearable
                        styles={reactSelectCustomStyles}
                        menuPortalTarget={document.body}
                        menuPosition="fixed"
                        closeMenuOnScroll
                    />
                </div>
            </section>

            <DataTableBase
                columns={columns}
                data={applications}
                progressPending={isLoading}
                paginationPerPage={limit}
                paginationTotalRows={totalData?.data?.pagination?.total}
                onChangePage={(page) => setCurrentPage(page)}
                onChangeRowsPerPage={(newPerPage, page) => {
                    setLimit(newPerPage);
                    setCurrentPage(page);
                }}
            />
        </main>
    );
};
