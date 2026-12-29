import { useEffect, useState } from "react";
import moment from "moment";
import { Calendar, Download, Users } from "lucide-react";
import DashboardStatsSkeleton from "../../../../components/UI/LoadingSkeletons/DashboardStatsSkeleton";
import { useGetAllReportUsersQuery } from "../../../../redux/features/APIEndpoints/reportUsersApi/reportUsersApi";
import { TableColumn } from "react-data-table-component";
import DataTableBase from "../../../../components/DataTableBase";

type TUser = {
  _id: string;
  name: string;
  phone: string;
  email: string;
  downloadedFileName: string;
  createdAt: string;
  updatedAt: string;
};

const PdfDownloadedUserTable = () => {

  const [limit, setLimit] = useState<number>(10);
  const [page, setPage] = useState<number>(1);
  const [paginationFields, setPaginationFields] = useState({
    totalRecords: 0,
  });

  const { data, isLoading } = useGetAllReportUsersQuery({ page, limit });

  const sortedUsers: TUser[] = data?.data?.usersData;

  // Calculate statistics
  const totalDownloads = sortedUsers?.length;
  const todayDownloads = sortedUsers?.filter((user: TUser) =>
    moment(user.createdAt).isSame(moment(), "day")
  ).length;
  const thisWeekDownloads = sortedUsers?.filter((user: TUser) =>
    moment(user.createdAt).isSame(moment(), "week")
  ).length;

  const columns: TableColumn<TUser>[] = [
    {
      name: "S.No",
      cell: (_row, i) => ((page - 1) * limit) + i + 1,
      center: true,
      width: "100px",
    },
    {
      name: "Name",
      cell: (row) => (
        <p className="w-full truncate text-center" title={row?.name}>{row?.name}</p>
      ),
      center: true,
      minWidth: "150px"
    },
    {
      name: "Phone",
      cell: (row) => row?.phone,
      center: true,
      minWidth: "150px",
    },
    {
      name: "Email",
      cell: (row) => (
        <p className="w-full truncate text-center" title={row?.email}>{row?.email}</p>
      ),
      center: true,
      minWidth: "200px"
    },
    {
      name: "Report Name",
      cell: (row) => (
        <span
          className="w-full truncate text-center"
          title={row?.downloadedFileName}
        >
          {row?.downloadedFileName}
        </span>
      ),
      center: true,
      minWidth: "150px"
    },
    {
      name: "Created At",
      cell: (row) => moment(row?.createdAt).format("MMMM Do YYYY, h:mm:ss a"),
      center: true,
      width: "250px"
    },
  ];

  const handlePerRowsChange = (l: number) => {
    setPage(1);
    setLimit(l);
  };

  useEffect(() => {
    if (data?.data?.totalDownloadedUsers) {
      setPaginationFields({
        totalRecords: data?.data?.totalDownloadedUsers,
      });
    };
  }, [data]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="dark:bg-gray-900 dark:text-gray-100 min-h-screen">
      {/* Summary Statistics Section */}
      {isLoading ? (
        <DashboardStatsSkeleton numOfCards={3} />
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <div className="dark:bg-gray-800 rounded-lg shadow-md p-4 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Total Downloads
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {totalDownloads}
                </p>
              </div>
              <div className="bg-blue-100 dark:bg-blue-900/20 p-3 rounded-full">
                <Download className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Today's Downloads
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {todayDownloads}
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
                  {thisWeekDownloads}
                </p>
              </div>
              <div className="bg-purple-100 dark:bg-purple-900/20 p-3 rounded-full">
                <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </div>
        </section>
      )}

      <section>
        <h1 className="text-[1.5rem] font-semibold mb-2 dark:text-white">
          PDF Report Downloaded Users List
        </h1>
        <DataTableBase
          columns={columns}
          data={sortedUsers}
          progressPending={isLoading}
          paginationPerPage={limit}
          paginationTotalRows={paginationFields?.totalRecords}
          onChangePage={(p) => setPage(p)}
          onChangeRowsPerPage={handlePerRowsChange}
        />
      </section>
    </div>
  );
};

export default PdfDownloadedUserTable;
