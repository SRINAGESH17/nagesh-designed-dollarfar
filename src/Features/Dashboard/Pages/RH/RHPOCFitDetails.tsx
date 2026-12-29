import { useParams, useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import { useGetSinglePOCFitQuery } from "../../../../redux/features/APIEndpoints/POCFit/POCFitApi";

function POCFitDetailsSkeleton(): JSX.Element {
  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-2 text-gray-300 dark:text-gray-600">
            <div className="w-5 h-5 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
            <div className="w-20 h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
          </div>
        </div>

        <div className="flex justify-between items-start">
          <div>
            <div className="h-8 w-64 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-2"></div>
            <div className="h-5 w-72 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-6">
          {/* Personal Information Section */}
          <div className="mb-8">
            <div className="flex items-center mb-4 pb-2 border-b dark:border-gray-700">
              <Icon
                icon="mdi:account-circle"
                className="inline-block mr-2 text-gray-300 dark:text-gray-600"
              />
              <div className="h-6 w-40 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div>
                  <div className="h-4 w-20 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-1"></div>
                  <div className="h-7 w-48 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                </div>
                <div>
                  <div className="h-4 w-16 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-1"></div>
                  <div className="h-7 w-56 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-1"></div>
                  <div className="flex items-center gap-2">
                    <Icon
                      icon="mdi:map-marker-outline"
                      className="text-gray-300 dark:text-gray-600"
                    />
                    <div className="h-7 w-40 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* POC Details Section */}
          <div className="mb-8">
            <div className="flex items-center mb-4 pb-2 border-b dark:border-gray-700">
              <Icon
                icon="mdi:clipboard-check-outline"
                className="inline-block mr-2 text-gray-300 dark:text-gray-600"
              />
              <div className="h-6 w-36 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Participation Type Card */}
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                <div className="h-4 w-28 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-2"></div>
                <div className="flex items-center gap-2">
                  <Icon
                    icon="mdi:account"
                    className="text-gray-300 dark:text-gray-600"
                  />
                  <div className="h-7 w-24 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                </div>
              </div>

              {/* Duration Card */}
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                <div className="h-4 w-16 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-2"></div>
                <div className="flex items-center gap-2">
                  <Icon
                    icon="mdi:calendar-clock"
                    className="text-gray-300 dark:text-gray-600"
                  />
                  <div className="h-7 w-20 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                </div>
              </div>

              {/* Preferred Month Card */}
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                <div className="h-4 w-28 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-2"></div>
                <div className="flex items-center gap-2">
                  <Icon
                    icon="mdi:calendar-month"
                    className="text-gray-300 dark:text-gray-600"
                  />
                  <div className="h-7 w-32 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                </div>
              </div>

              {/* Open to Vijayawada Card */}
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                <div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-2"></div>
                <div className="flex items-center gap-2">
                  <Icon
                    icon="mdi:flag"
                    className="text-gray-300 dark:text-gray-600"
                  />
                  <div className="h-7 w-20 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Personas Section */}
          <div className="mb-8">
            <div className="flex items-center mb-4 pb-2 border-b dark:border-gray-700">
              <Icon
                icon="mdi:tag-multiple-outline"
                className="inline-block mr-2 text-gray-300 dark:text-gray-600"
              />
              <div className="h-6 w-48 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
              <div className="ml-2 h-5 w-12 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
            </div>
            <div className="flex flex-wrap gap-2">
              {[1, 2, 3, 4, 5].map((item) => (
                <div
                  key={item}
                  className="inline-flex items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-full"
                >
                  <Icon
                    icon="mdi:check-circle-outline"
                    className="mr-2 text-gray-300 dark:text-gray-600"
                  />
                  <div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Notes Section Skeleton (always show during loading) */}
          <div className="mb-8">
            <div className="flex items-center mb-4 pb-2 border-b dark:border-gray-700">
              <Icon
                icon="mdi:note-text-outline"
                className="inline-block mr-2 text-gray-300 dark:text-gray-600"
              />
              <div className="h-6 w-32 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
              <div className="space-y-2">
                <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                <div className="h-4 w-5/6 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                <div className="h-4 w-4/6 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
              </div>
            </div>
          </div>

          {/* Context Sections Skeleton */}
          <div className="mb-8 bg-gray-50 dark:bg-gray-700/50 border-l-4 border-gray-300 dark:border-gray-600 p-4 rounded-r-lg">
            <div className="flex items-start gap-3">
              <Icon
                icon="mdi:information"
                className="w-5 h-5 text-gray-300 dark:text-gray-600 mt-0.5"
              />
              <div className="flex-1">
                <div className="h-5 w-40 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-2"></div>
                <div className="h-4 w-64 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
              </div>
            </div>
          </div>

          {/* Validation Goal Section */}
          <div>
            <div className="flex items-center mb-4 pb-2 border-b dark:border-gray-700">
              <Icon
                icon="mdi:target"
                className="inline-block mr-2 text-gray-300 dark:text-gray-600"
              />
              <div className="h-6 w-32 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-6">
              <div className="space-y-3">
                <div className="h-5 w-full bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                <div className="h-5 w-5/6 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                <div className="h-5 w-4/6 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 dark:bg-gray-700/50 px-6 py-4 border-t dark:border-gray-700">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
              <div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
            </div>
            <div className="flex gap-3">
              <div className="h-10 w-24 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export type IPOCFit = {
  _id: string;
  name: string;
  email: string;
  origin: string;
  otherOrigin: string;
  openVja: string;
  months: string;
  duration: string;
  party: string;
  priorities: string[];
  notes: string;
};

export default function RHPOCFitDetails(): JSX.Element {
  const { pocFitId } = useParams<{ pocFitId: string }>();
  const navigate = useNavigate();

  const { data, isLoading } = useGetSinglePOCFitQuery(pocFitId);
  const submission: IPOCFit = data?.data || {};

  if (isLoading) {
    return <POCFitDetailsSkeleton />;
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          >
            <Icon icon="mdi:arrow-left" className="w-5 h-5" />
            Back to List
          </button>
        </div>

        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
              POC Fit Submission Details
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Detailed information for {submission.name}'s submission
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-6">
          {/* Personal Information Section */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 pb-2 border-b dark:border-gray-700">
              <Icon icon="mdi:account-circle" className="inline-block mr-2" />
              Personal Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Full Name
                  </label>
                  <p className="text-lg font-medium text-gray-900 dark:text-white">
                    {submission.name}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Email Address
                  </label>
                  <p className="text-lg font-medium text-gray-900 dark:text-white">
                    {submission.email}
                  </p>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Primary Location
                  </label>
                  <div className="flex items-center gap-2">
                    <Icon
                      icon="mdi:map-marker-outline"
                      className="text-gray-400 dark:text-gray-500"
                    />
                    <p className="text-lg font-medium text-gray-900 dark:text-white">
                      {submission.origin}
                      {submission.origin === "other" &&
                        submission.otherOrigin && (
                          <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">
                            ({submission.otherOrigin})
                          </span>
                        )}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* POC Details Section */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 pb-2 border-b dark:border-gray-700">
              <Icon
                icon="mdi:clipboard-check-outline"
                className="inline-block mr-2"
              />
              POC Fit Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                  Participation Type
                </label>
                <div className="flex items-center gap-2">
                  <Icon
                    icon={
                      submission.party === "Individual"
                        ? "mdi:account"
                        : submission.party === "Couple"
                          ? "mdi:account-group"
                          : "mdi:account-multiple"
                    }
                    className="text-teal-500 dark:text-teal-400"
                  />
                  <p className="text-lg font-medium text-gray-900 dark:text-white">
                    {submission.party}
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                  Duration
                </label>
                <div className="flex items-center gap-2">
                  <Icon
                    icon="mdi:calendar-clock"
                    className="text-green-500 dark:text-green-400"
                  />
                  <p className="text-lg font-medium text-gray-900 dark:text-white">
                    {submission.duration}
                  </p>
                </div>
              </div>

              {/* Added: Preferred Month */}
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                  Preferred Month
                </label>
                <div className="flex items-center gap-2">
                  <Icon
                    icon="mdi:calendar-month"
                    className="text-purple-500 dark:text-purple-400"
                  />
                  <p className="text-lg font-medium text-gray-900 dark:text-white">
                    {submission.months}
                  </p>
                </div>
              </div>

              {/* Added: Open to Vijayawada */}
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                  Open to Vijayawada
                </label>
                <div className="flex items-center gap-2">
                  <Icon
                    icon="mdi:flag"
                    className="text-orange-500 dark:text-orange-400"
                  />
                  <p className="text-lg font-medium text-gray-900 dark:text-white">
                    {submission.openVja}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Personas Section - Updated to show all priorities */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 pb-2 border-b dark:border-gray-700">
              <Icon
                icon="mdi:tag-multiple-outline"
                className="inline-block mr-2"
              />
              Selected Seasonal Living Priorities
              <span className="ml-2 text-sm font-normal text-gray-500 dark:text-gray-400">
                ({submission.priorities?.length || 0} selected)
              </span>
            </h2>
            <div className="flex flex-wrap gap-2">
              {submission?.priorities?.map((priority, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-4 py-2 bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 rounded-full text-sm font-medium"
                >
                  <Icon icon="mdi:check-circle-outline" className="mr-2" />
                  {priority}
                </span>
              ))}
              {(!submission.priorities ||
                submission.priorities.length === 0) && (
                <p className="text-gray-500 dark:text-gray-400 italic">
                  No priorities selected
                </p>
              )}
            </div>
          </div>

          {/* Added: Notes Section */}
          {submission.notes && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 pb-2 border-b dark:border-gray-700">
                <Icon
                  icon="mdi:note-text-outline"
                  className="inline-block mr-2"
                />
                Additional Notes
              </h2>
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                  {submission.notes}
                </p>
              </div>
            </div>
          )}

          {/* Added: Other Origin Context (if applicable) */}
          {submission.origin === "other" && submission.otherOrigin && (
            <div className="mb-8 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 dark:border-blue-400 p-4 rounded-r-lg">
              <div className="flex items-start gap-3">
                <Icon
                  icon="mdi:information"
                  className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5"
                />
                <div>
                  <h3 className="font-semibold text-blue-900 dark:text-blue-300">
                    Other Location Specified
                  </h3>
                  <p className="text-blue-800 dark:text-blue-400">
                    User specified their location as:{" "}
                    <strong className="dark:text-blue-300">
                      {submission.otherOrigin}
                    </strong>
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Added: Unsure Context (if applicable) */}
          {submission.origin === "unsure" && (
            <div className="mb-8 bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-500 dark:border-purple-400 p-4 rounded-r-lg">
              <div className="flex items-start gap-3">
                <Icon
                  icon="mdi:help-circle"
                  className="w-5 h-5 text-purple-600 dark:text-purple-400 mt-0.5"
                />
                <div>
                  <h3 className="font-semibold text-purple-900 dark:text-purple-300">
                    Unsure About Location
                  </h3>
                  <p className="text-purple-800 dark:text-purple-400 text-sm">
                    User indicated being unsure about their primary location.
                    The Readiness Checklist was recommended.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 dark:bg-gray-700/50 px-6 py-4 border-t dark:border-gray-700">
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Submission ID: {pocFitId}
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => navigate(-1)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Go Back
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
