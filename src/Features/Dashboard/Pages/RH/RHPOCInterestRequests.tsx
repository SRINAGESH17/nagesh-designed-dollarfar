import { Link } from "react-router-dom";
import moment from "moment";
import DashboardStatsSkeleton from "../../../../components/UI/LoadingSkeletons/DashboardStatsSkeleton";
import { Calendar, Users } from "lucide-react";
import { useGetAllRHPOCInterestsQuery } from "../../../../redux/features/APIEndpoints/RH/RHPOCInterestApi";
import { Icon } from "@iconify/react";
import DataTableBase from "../../../../components/DataTableBase";
import { TableColumn } from "react-data-table-component";
import { useState } from "react";

export const POCFitsTableBodySkeleton = () => {
  const skeletonRows = Array.from({ length: 5 });

  return (
    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-300 dark:divide-gray-700">
      {skeletonRows.map((_, index) => (
        <tr
          key={index}
          className="hover:bg-gray-50 dark:hover:bg-gray-700 animate-pulse"
        >
          {[...Array(6)].map((_, colIndex) => (
            <td
              key={colIndex}
              className="px-4 py-2 text-sm border border-gray-300 dark:border-gray-600"
            >
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  );
};

interface TPOCInterest {
  _id?: string;
  fullname: string;
  email: string;
  country: string;
  ageRange: string;
  motivation: string[];
  motivation_other: string;
  mindset: string;
  not_tourism: string;
  priority: string;
  exploratory: string;
  travel_importance: string;
  availability: string;
  mobility_ack: string;
  worthwhile: string;
  next_step: string;
  consent: boolean;
  createdAt: string;
  age_range: string;
};

export default function RHPOCInterestRequests(): JSX.Element {

  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const { data, isLoading } = useGetAllRHPOCInterestsQuery({ page: currentPage, limit });

  const pocInterests: TPOCInterest[] = data?.data?.result ?? [];

  const totalRequests = data?.data?.summary?.total ?? 0;
  const todayRequests = data?.data?.summary?.today ?? 0;
  const thisWeekRequests = data?.data?.summary?.thisWeek ?? 0;

  const formatMotivations = (motivations: string[]) => {
    if (!motivations || motivations.length === 0) return "N/A";
    if (motivations.length === 1) return motivations[0];
    return `${motivations[0]} +${motivations.length - 1} more`;
  };

  const columns: TableColumn<TPOCInterest>[] = [
    {
      name: "S.No",
      cell: (_row, i) => (currentPage - 1) * limit + i + 1,
      center: true,
      width: "100px"
    },
    {
      name: "Full Name",
      cell: (row) => (
        <p className="truncate w-full text-center" title={row?.fullname}>{row?.fullname}</p>
      ),
      center: true,
      width: "180px",
    },
    {
      name: "Email",
      cell: (row) => (
        <p className="truncate w-full text-center" title={row?.email}>{row?.email}</p>
      ),
      center: true,
      width: "250px",
    },
    {
      name: "Age Range",
      cell: (row) => (
        <span>{row?.ageRange ?? row?.age_range ?? "N/A"}</span>
      ),
      center: true,
      width: "150px",
    },
    {
      name: "Country",
      cell: (row) => (
        <span>{row?.country ?? "N.A"}</span>
      ),
      center: true,
      width: "140px"
    },
    {
      name: "Motivation",
      cell: (row) => (
        <p
          className="truncate w-full"
          title={formatMotivations(row.motivation)}
        >
          {formatMotivations(row.motivation)}
        </p>
      ),
      center: true,
      width: "280px"
    },
    {
      name: "Submitted At",
      cell: (row) => (
        <span className="text-center">{moment(row.createdAt).format("MMM DD, YYYY")}</span>
      ),
      center: true,
      width: "150px"
    },
    {
      name: "Action",
      cell: (row) => (
        <Link
          to={`/rh-dashboard/poc-interest-details/${row._id}`}
          className="flex h-9 w-9 items-center justify-center rounded-md border border-gray-300 hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-700 transition"
          title="View"
        >
          <Icon
            icon="mdi:eye-outline"
            className="text-lg text-blue-600"
          />
        </Link>
      ),
      center: true,
      width: "100px"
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

  return (
    <main>
      {/* Summary Statistics Section */}
      {isLoading ? (
        <DashboardStatsSkeleton numOfCards={3} />
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Total Requests
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {totalRequests}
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
                  Today's Requests
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {todayRequests}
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
                  {thisWeekRequests}
                </p>
              </div>
              <div className="bg-purple-100 dark:bg-purple-900/20 p-3 rounded-full">
                <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="mb-10">
        <h1 className="text-[1.5rem] font-semibold mb-2 text-gray-900 dark:text-white">
          POC Interest Requests
        </h1>

        <DataTableBase
          columns={columns}
          data={pocInterests ?? []}
          progressPending={isLoading}
          paginationPerPage={limit}
          paginationTotalRows={data?.data?.pagination?.total ?? 0}
          onChangePage={handlePageChange}
          onChangeRowsPerPage={handlePerRowsChange}
        />
      </div>
    </main>
  );
}
