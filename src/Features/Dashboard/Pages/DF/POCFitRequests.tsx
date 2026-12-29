import { Link } from "react-router-dom";
import { useGetAllPOCFitsQuery } from "../../../../redux/features/APIEndpoints/POCFit/POCFitApi";
import moment from "moment";
import { Calendar, Users } from "lucide-react";

const POCFitRequestsSkeleton = () => {
  // Skeleton rows for the table body
  const skeletonRows = Array.from({ length: 5 });
  const tableColumns = Array.from({ length: 7 });
  const statsCards = Array.from({ length: 3 });
  const tableHeaders = [
    "Full Name",
    "Email",
    "Phone",
    "Origin",
    "Participating As",
    "Duration",
    "Action",
  ];

  return (
    <main>
      {/* Summary Statistics Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {statsCards.map((_, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 border border-gray-200 dark:border-gray-700 animate-pulse"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24 mb-2"></div>
                <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
              </div>
              <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-full">
                {index === 0 ? (
                  <Users className="w-6 h-6 text-gray-300 dark:text-gray-600" />
                ) : index === 1 ? (
                  <Calendar className="w-6 h-6 text-gray-300 dark:text-gray-600" />
                ) : (
                  <Users className="w-6 h-6 text-gray-300 dark:text-gray-600" />
                )}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Table Section */}
      <div className="mb-10">
        <div className="mb-4">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-48 animate-pulse mb-2"></div>
        </div>

        <div className="overflow-x-auto">
          <table className="border-collapse border border-gray-300 dark:border-gray-600 w-full text-gray-900 dark:text-white">
            <thead>
              <tr className="bg-gray-100 dark:bg-gray-700">
                {tableHeaders.map((__, index) => (
                  <th
                    key={index}
                    className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-left"
                  >
                    <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-20 animate-pulse"></div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-300 dark:divide-gray-700">
              {skeletonRows.map((_, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700 animate-pulse"
                >
                  {tableColumns.map((_, colIndex) => (
                    <td
                      key={colIndex}
                      className="border border-gray-300 dark:border-gray-600 px-4 py-2"
                    >
                      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
};

export type IPOCFit = {
  _id: string;
  name: string;
  email: string;
  phone: string;
  origin: string;
  otherOrigin: string;
  openVja: string;
  months: string;
  duration: string;
  party: string;
  priorities: string[];
  notes: string;
  createdAt: string;
};

export default function POCFitRequests(): JSX.Element {
  const { data, isLoading } = useGetAllPOCFitsQuery(undefined);

  const pocFits: IPOCFit[] = data?.data
    ? [...data.data].sort(
        (a: IPOCFit, b: IPOCFit) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
    : [];

  // Calculate statistics
  const totalDownloads = pocFits?.length;
  const todayDownloads = pocFits?.filter((user) =>
    moment(user.createdAt).isSame(moment(), "day"),
  ).length;
  const thisWeekDownloads = pocFits?.filter((user) =>
    moment(user.createdAt).isSame(moment(), "week"),
  ).length;

  if (isLoading) {
    return <POCFitRequestsSkeleton />;
  }

  return (
    <main>
      {/* Summary Statistics Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Total Requests
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {totalDownloads}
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
      <div className="mb-10">
        <h1 className="text-[1.5rem] font-semibold mb-2 text-gray-900 dark:text-white">
          POC Fit Requests
        </h1>

        <div className="overflow-x-auto">
          <table className="border-collapse border border-gray-300 dark:border-gray-600 w-full text-gray-900 dark:text-white">
            <thead>
              <tr className="bg-gray-100 dark:bg-gray-700">
                <th className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-left">
                  Full Name
                </th>
                <th className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-left">
                  Email
                </th>
                <th className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-left">
                  Phone
                </th>
                <th className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-left">
                  Origin
                </th>
                <th className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-left">
                  Participating As
                </th>
                <th className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-left">
                  Duration
                </th>
                <th className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-left">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {pocFits?.map((submission: IPOCFit, index: number) => (
                <tr
                  key={index}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">
                    {submission.name}
                  </td>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">
                    {submission.email}
                  </td>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">
                    {submission.phone}
                  </td>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">
                    {submission.origin}
                  </td>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">
                    {submission.party}
                  </td>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">
                    {submission.duration}
                  </td>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">
                    <Link
                      to={`/dashboard/poc-fit-details/${submission._id}`}
                      className="border-[1px] border-gray-300 dark:border-gray-600 hover:border-gray-500 dark:hover:border-gray-400 rounded-md px-3 py-1 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                    >
                      Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
