import { useEffect } from "react";
import BookedSessions from "../../Components/BookedSessions";
import ConsultationScheduleForm from "../../Components/ConsultationScheduleForm";
import { TSession } from "../../types/session.type";
import { useGetAllConsultationSessoinsQuery } from "../../../../redux/features/APIEndpoints/consultationSessionApi/consultationSessionApi";
import moment from "moment";
import DashboardStatsSkeleton from "../../../../components/UI/LoadingSkeletons/DashboardStatsSkeleton";
import { Calendar, Users } from "lucide-react";

export default function HumanGuidanceRequest() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  const { data, isLoading } = useGetAllConsultationSessoinsQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  const allSessions: TSession[] = data?.data
    ? [...data.data].sort(
        (a: TSession, b: TSession) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
    : [];

  // Calculate statistics
  const totalDownloads = allSessions?.filter(
    (s) => s.platform === "Dollarfar",
  ).length;

  const todayDownloads = allSessions
    ?.filter((s) => s.platform === "Dollarfar")
    .filter((user) => moment(user.createdAt).isSame(moment(), "day")).length;

  const thisWeekDownloads = allSessions
    ?.filter((s) => s.platform === "Dollarfar")
    .filter((user) => moment(user.createdAt).isSame(moment(), "week")).length;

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
                  Total Sessions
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
                  Today's Sessions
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

      <BookedSessions />
      <ConsultationScheduleForm />
    </main>
  );
}
