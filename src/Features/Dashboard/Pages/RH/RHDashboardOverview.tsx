/* eslint-disable @typescript-eslint/no-explicit-any */
import { Users, FileText, TrendingUp, User, Phone, FileUser } from "lucide-react";
import { useEffect } from "react";
import { useGetAllRHPOCInterestsQuery } from "../../../../redux/features/APIEndpoints/RH/RHPOCInterestApi";
import { useGetAllConsultationSessoinsQuery } from "../../../../redux/features/APIEndpoints/consultationSessionApi/consultationSessionApi";
import { TSession } from "../../types/session.type";
import { useGetAllContactFormSubmissionsQuery } from "../../../../redux/features/APIEndpoints/RH/RHContactFormApi";
import { useFetchAllFreePocFitCallsQuery } from "../../../../redux/features/APIEndpoints/RH/RHFreePOCFitApi";
import { useFetchAllCandidateApplicationsQuery } from "../../../../redux/features/APIEndpoints/RH/RHCandidateApplicationApi";

interface DashboardStats {
  totalPOCInterest: number;
  totalConsultationSessions: number;
  recentRetirementPlans: number; // Last 7 days
  recentPdfDownloads: number; // Last 7 days
  totalContactFormSubmissions: number;
  recentContactFormSubmissions: number; // Last 7 days
  totalFreePOCFitCalls: number;
  recentFreePOCFitCalls: number; // Last 7 days
  totalCandidateApplications: number;
  recentCandidateApplications: number; // Last 7 days
};

const DashboardOverviewSkeleton = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {[...Array(5)].map((_, index) => (
        <div
          key={index}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 animate-pulse"
        >
          <div className="flex items-center justify-between">
            <div className="flex-1">
              {/* Title skeleton */}
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2"></div>

              {/* Value skeleton */}
              <div className="h-7 bg-gray-300 dark:bg-gray-600 rounded w-1/2 mt-3 mb-4"></div>

              {/* Trend skeleton */}
              <div className="flex items-center mt-2">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-4 mr-2"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
              </div>

              {/* Description skeleton */}
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-full mt-4"></div>
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-2/3 mt-2"></div>
            </div>

            {/* Icon skeleton */}
            <div className="p-3 rounded-full bg-gray-200 dark:bg-gray-700 ml-4">
              <div className="w-6 h-6 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default function RHDashboardOverview() {

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const { data: pocInterests, isLoading } =
    useGetAllRHPOCInterestsQuery({ page: 1, limit: 1 });

  const { data: consultationSessions } =
    useGetAllConsultationSessoinsQuery(undefined);

  const { data: contactFormData } = useGetAllContactFormSubmissionsQuery({ platform: "RetireHow" });

  const { data: freePOCFitCallData } = useFetchAllFreePocFitCallsQuery({
    page: 0,
    limit: 0,
    status: "",
  },
    {
      refetchOnMountOrArgChange: true,
    });

  const { data: candidateApplications } = useFetchAllCandidateApplicationsQuery({
    page: 0,
    limit: 0,
    searchInput: "",
    mainArea: "",
    status: "",
  });

  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

  const stats: DashboardStats = {
    totalPOCInterest: pocInterests?.data?.summary?.total || 0,
    totalConsultationSessions:
      consultationSessions?.data?.filter(
        (s: TSession) => s.platform === "RetireHow",
      ).length || 0,
    recentRetirementPlans: pocInterests?.data?.summary?.last7Days || 0,
    recentPdfDownloads:
      consultationSessions?.data
        ?.filter((s: TSession) => s.platform === "RetireHow")
        .filter((user: any) => new Date(user.createdAt) > oneWeekAgo).length ||
      0,
    totalContactFormSubmissions: contactFormData?.data?.result?.length,
    recentContactFormSubmissions: contactFormData?.data?.result?.filter((item: any) => new Date(item?.createdAt) > oneWeekAgo)?.length || 0,
    totalFreePOCFitCalls: freePOCFitCallData?.data?.summary?.totalFitCalls ?? 0,
    recentFreePOCFitCalls: freePOCFitCallData?.data?.summary?.thisWeekCalls || 0,
    totalCandidateApplications: candidateApplications?.data?.allApplications
      ?.length,
    recentCandidateApplications: candidateApplications?.data?.allApplications
      ?.filter((application: any) => new Date(application.createdAt) > oneWeekAgo).length || 0
  };

  const statCards = [
    {
      title: "POC Interest Requests",
      value: stats?.totalPOCInterest || 0,
      recent: stats?.recentRetirementPlans || 0,
      icon: Users,
      color: "blue",
      description: "Total POC Interest Requests",
    },
    {
      title: "Consultation Sessions",
      value: stats?.totalConsultationSessions || 0,
      recent: stats?.recentPdfDownloads || 0,
      icon: FileText,
      color: "green",
      description: "Total Booked Consultation Sessions",
    },
    {
      title: "Contact Form Submissions",
      value: stats?.totalContactFormSubmissions || 0,
      recent: stats?.recentContactFormSubmissions || 0,
      icon: User,
      color: "purple",
      description: "Total Contact Submissions",
    },
    {
      title: "POC Fit Calls",
      value: stats?.totalFreePOCFitCalls || 0,
      recent: stats?.recentFreePOCFitCalls || 0,
      icon: Phone,
      color: "red",
      description: "Total Booked Free Fit Calls",
    },
    {
      title: "Candidate Applications",
      value: stats?.totalCandidateApplications || 0,
      recent: stats?.recentCandidateApplications || 0,
      icon: FileUser,
      color: "Blue",
      description: "Total Candidate Applications",
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: { [key: string]: { light: string; dark: string } } = {
      blue: {
        light: "bg-blue-100 text-blue-600",
        dark: "bg-blue-900/20 text-blue-400",
      },
      green: {
        light: "bg-green-100 text-green-600",
        dark: "bg-green-900/20 text-green-400",
      },
      purple: {
        light: "bg-purple-100 text-purple-600",
        dark: "bg-purple-900/20 text-purple-400",
      },
      orange: {
        light: "bg-orange-100 text-orange-600",
        dark: "bg-orange-900/20 text-orange-400",
      },
    };
    const colorSet = colors[color] || {
      light: "bg-gray-100 text-gray-600",
      dark: "bg-gray-700 text-gray-400",
    };
    return `${colorSet.light} dark:${colorSet.dark}`;
  };

  return (
    <div className="space-y-6 dark:bg-gray-900 dark:text-gray-100 min-h-screen">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Welcome to Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mt-2">
          Select an option from the sidebar to view detailed analytics and
          manage your content.
        </p>
      </div>

      {/* Stats Grid */}
      {isLoading ? (
        <DashboardOverviewSkeleton />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {statCards.map((card, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {card.title}
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                    {card.value}
                  </p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="w-4 h-4 text-green-500 dark:text-green-400 mr-1" />
                    <span className="text-sm text-green-600 dark:text-green-400">
                      +{card.recent} this week
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                    {card.description}
                  </p>
                </div>
                <div
                  className={`p-3 rounded-full ${getColorClasses(card.color)}`}
                >
                  <card.icon className="w-6 h-6" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
