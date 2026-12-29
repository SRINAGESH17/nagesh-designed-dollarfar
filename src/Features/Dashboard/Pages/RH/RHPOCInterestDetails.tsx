import { useParams, useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import { useGetSingleRHPOCInterestQuery } from "../../../../redux/features/APIEndpoints/RH/RHPOCInterestApi";
import moment from "moment";

interface IPOCInterest {
  _id?: string;
  fullname: string;
  email: string;
  country: string;
  age_range?: string;
  ageRange?: string;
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
  updatedAt?: string;
};

export function RHPOCInterestDetailsSkeleton(): JSX.Element {
  return (
    <div className="animate-pulse">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-2 text-gray-400">
            <Icon icon="mdi:arrow-left" className="w-5 h-5" />
            <div className="h-4 w-24 bg-gray-200 rounded"></div>
          </div>
        </div>

        <div className="flex justify-between items-start">
          <div>
            <div className="h-8 w-96 bg-gray-200 rounded mb-2"></div>
            <div className="h-5 w-64 bg-gray-200 rounded"></div>
          </div>

          <div className="flex items-center gap-2">
            <div className="h-7 w-40 bg-gray-200 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
        <div className="p-6">
          {/* Personal Information Section Skeleton */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b">
              <Icon icon="mdi:account-circle" className="text-gray-300" />
              <div className="h-6 w-48 bg-gray-200 rounded"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <div className="h-4 w-24 bg-gray-200 rounded mb-2"></div>
                  <div className="flex items-center gap-2">
                    <Icon icon="mdi:account" className="text-gray-300" />
                    <div className="h-6 w-48 bg-gray-200 rounded"></div>
                  </div>
                </div>
                <div>
                  <div className="h-4 w-20 bg-gray-200 rounded mb-2"></div>
                  <div className="flex items-center gap-2">
                    <Icon icon="mdi:email" className="text-gray-300" />
                    <div className="h-6 w-64 bg-gray-200 rounded"></div>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="h-4 w-24 bg-gray-200 rounded mb-2"></div>
                  <div className="flex items-center gap-2">
                    <Icon icon="mdi:calendar-range" className="text-gray-300" />
                    <div className="h-6 w-32 bg-gray-200 rounded"></div>
                  </div>
                </div>
                <div>
                  <div className="h-4 w-20 bg-gray-200 rounded mb-2"></div>
                  <div className="flex items-center gap-2">
                    <Icon
                      icon="mdi:map-marker-outline"
                      className="text-gray-300"
                    />
                    <div className="h-6 w-40 bg-gray-200 rounded"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Motivation Section Skeleton */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b">
              <Icon icon="mdi:fire" className="text-gray-300" />
              <div className="h-6 w-40 bg-gray-200 rounded"></div>
            </div>
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-8 w-32 bg-gray-200 rounded-full"
                  ></div>
                ))}
              </div>
              <div className="h-20 w-full bg-gray-200 rounded"></div>
            </div>
          </div>

          {/* Mindset & Priority Section Skeleton */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b">
              <Icon icon="mdi:brain" className="text-gray-300" />
              <div className="h-6 w-48 bg-gray-200 rounded"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="h-4 w-24 bg-gray-200 rounded mb-2"></div>
                <div className="h-6 w-full bg-gray-200 rounded"></div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="h-4 w-24 bg-gray-200 rounded mb-2"></div>
                <div className="h-6 w-full bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>

          {/* Travel Preferences Section Skeleton */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b">
              <Icon icon="mdi:airplane" className="text-gray-300" />
              <div className="h-6 w-40 bg-gray-200 rounded"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-gray-50 rounded-lg p-4">
                  <div className="h-4 w-32 bg-gray-200 rounded mb-2"></div>
                  <div className="h-6 w-full bg-gray-200 rounded"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Acknowledgments Section Skeleton */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b">
              <Icon icon="mdi:check-all" className="text-gray-300" />
              <div className="h-6 w-48 bg-gray-200 rounded"></div>
            </div>
            <div className="space-y-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center gap-2">
                  <Icon icon="mdi:check-circle" className="text-gray-300" />
                  <div className="h-5 w-64 bg-gray-200 rounded"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Timestamps Section Skeleton */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b">
              <Icon icon="mdi:clock-outline" className="text-gray-300" />
              <div className="h-6 w-44 bg-gray-200 rounded"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="h-4 w-24 bg-gray-200 rounded mb-2"></div>
                <div className="flex items-center gap-2">
                  <Icon icon="mdi:calendar-plus" className="text-gray-300" />
                  <div className="h-6 w-48 bg-gray-200 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 border-t">
          <div className="flex justify-between items-center">
            <div className="h-4 w-48 bg-gray-200 rounded"></div>
            <div className="flex gap-3">
              <div className="h-10 w-24 bg-gray-200 rounded-lg"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function RHPOCInterestDetails(): JSX.Element {

  const { pocInterestId } = useParams<{ pocInterestId: string }>();

  const navigate = useNavigate();

  const { data, isLoading } = useGetSingleRHPOCInterestQuery(pocInterestId);

  const submission: IPOCInterest = data?.data || {};

  if (isLoading) {
    return <RHPOCInterestDetailsSkeleton />;
  };

  if (!submission._id) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">Submission not found</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700"
        >
          Go Back
        </button>
      </div>
    );
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <Icon icon="mdi:arrow-left" className="w-5 h-5" />
            Back to List
          </button>
        </div>

        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              POC Interest Submission Details
            </h1>
            <p className="text-gray-600">
              Detailed information from {submission.fullname || "Unknown"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${submission.consent
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
                }`}
            >
              {submission.consent ? "✓ Consent Given" : "✗ No Consent"}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
        <div className="p-6">
          {/* Personal Information Section */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b flex items-center gap-2">
              <Icon icon="mdi:account-circle" className="text-teal-500" />
              Participant Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">
                    Full Name
                  </label>
                  <div className="flex items-center gap-2">
                    <Icon icon="mdi:account" className="text-gray-400" />
                    <p className="text-lg font-medium text-gray-900">
                      {submission.fullname}
                    </p>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">
                    Email Address
                  </label>
                  <div className="flex items-center gap-2">
                    <Icon icon="mdi:email" className="text-gray-400" />
                    <p className="text-lg font-medium text-gray-900">
                      {submission.email}
                    </p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">
                    Age Range
                  </label>
                  <div className="flex items-center gap-2">
                    <Icon icon="mdi:calendar-range" className="text-gray-400" />
                    <p className="text-lg font-medium text-gray-900">
                      {submission.age_range ?? submission.ageRange}
                    </p>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">
                    Country
                  </label>
                  <div className="flex items-center gap-2">
                    <Icon
                      icon="mdi:map-marker-outline"
                      className="text-gray-400"
                    />
                    <p className="text-lg font-medium text-gray-900">
                      {submission.country}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Motivation Section */}
          {submission.motivation && submission.motivation.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b flex items-center gap-2">
                <Icon icon="mdi:fire" className="text-orange-500" />
                Motivation
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-2">
                    Selected Motivations
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {submission.motivation.map((motivation, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-3 py-1 bg-orange-50 text-orange-700 rounded-full text-sm font-medium"
                      >
                        {motivation}
                      </span>
                    ))}
                  </div>
                </div>
                {submission.motivation_other && (
                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-1">
                      Other Motivation
                    </label>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-gray-700">
                        {submission.motivation_other}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Mindset & Priority Section */}
          {(submission.mindset || submission.priority) && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b flex items-center gap-2">
                <Icon icon="mdi:brain" className="text-purple-500" />
                Mindset & Priorities
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {submission.mindset && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <label className="block text-sm font-medium text-gray-500 mb-2">
                      Mindset
                    </label>
                    <p className="text-gray-900 font-medium">
                      {submission.mindset}
                    </p>
                  </div>
                )}
                {submission.priority && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <label className="block text-sm font-medium text-gray-500 mb-2">
                      Priority
                    </label>
                    <p className="text-gray-900 font-medium">
                      {submission.priority}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Travel Preferences Section */}
          {(submission.not_tourism ||
            submission.exploratory ||
            submission.travel_importance ||
            submission.availability) && (
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b flex items-center gap-2">
                  <Icon icon="mdi:airplane" className="text-blue-500" />
                  Travel Preferences
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {submission.not_tourism && (
                    <div className="bg-gray-50 rounded-lg p-4">
                      <label className="block text-sm font-medium text-gray-500 mb-2">
                        Not Tourism Statement
                      </label>
                      <p className="text-gray-900">{submission.not_tourism}</p>
                    </div>
                  )}
                  {submission.exploratory && (
                    <div className="bg-gray-50 rounded-lg p-4">
                      <label className="block text-sm font-medium text-gray-500 mb-2">
                        Exploratory Interest
                      </label>
                      <p className="text-gray-900">{submission.exploratory}</p>
                    </div>
                  )}
                  {submission.travel_importance && (
                    <div className="bg-gray-50 rounded-lg p-4">
                      <label className="block text-sm font-medium text-gray-500 mb-2">
                        Travel Importance
                      </label>
                      <p className="text-gray-900">
                        {submission.travel_importance}
                      </p>
                    </div>
                  )}
                  {submission.availability && (
                    <div className="bg-gray-50 rounded-lg p-4">
                      <label className="block text-sm font-medium text-gray-500 mb-2">
                        Availability
                      </label>
                      <p className="text-gray-900">{submission.availability}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

          {/* Acknowledgments Section */}
          {(submission.mobility_ack ||
            submission.worthwhile ||
            submission.next_step ||
            submission.consent) && (
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b flex items-center gap-2">
                  <Icon icon="mdi:check-all" className="text-green-500" />
                  Acknowledgments & Agreements
                </h2>
                <div className="space-y-3">
                  {submission.mobility_ack && (
                    <div className="flex items-center gap-2">
                      <Icon
                        icon={
                          submission.mobility_ack === "true"
                            ? "mdi:check-circle"
                            : "mdi:close-circle"
                        }
                        className={
                          submission.mobility_ack === "true"
                            ? "text-green-500"
                            : "text-red-500"
                        }
                      />
                      <span className="text-gray-700">
                        Mobility Acknowledgment:{" "}
                        {submission.mobility_ack === "true"
                          ? "Accepted"
                          : "Pending"}
                      </span>
                    </div>
                  )}
                  {submission.worthwhile && (
                    <div className="flex items-center gap-2">
                      <Icon
                        icon={
                          submission.worthwhile === "true"
                            ? "mdi:check-circle"
                            : "mdi:close-circle"
                        }
                        className={
                          submission.worthwhile === "true"
                            ? "text-green-500"
                            : "text-red-500"
                        }
                      />
                      <span className="text-gray-700">
                        Worthwhile Experience:{" "}
                        {submission.worthwhile === "true"
                          ? "Agreed"
                          : "Not agreed"}
                      </span>
                    </div>
                  )}
                  {submission.next_step && (
                    <div className="flex items-center gap-2">
                      <Icon
                        icon={
                          submission.next_step === "true"
                            ? "mdi:check-circle"
                            : "mdi:close-circle"
                        }
                        className={
                          submission.next_step === "true"
                            ? "text-green-500"
                            : "text-red-500"
                        }
                      />
                      <span className="text-gray-700">
                        Next Step Agreement:{" "}
                        {submission.next_step === "true"
                          ? "Agreed"
                          : "Not agreed"}
                      </span>
                    </div>
                  )}
                  {submission.consent && (
                    <div className="flex items-center gap-2">
                      <Icon
                        icon={
                          submission.consent
                            ? "mdi:check-circle"
                            : "mdi:close-circle"
                        }
                        className={
                          submission.consent ? "text-green-500" : "text-red-500"
                        }
                      />
                      <span className="text-gray-700">
                        Data Consent: {submission.consent ? "Given" : "Not given"}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

          {/* Timestamps Section */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b flex items-center gap-2">
              <Icon icon="mdi:clock-outline" className="text-gray-500" />
              Submission Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <label className="block text-sm font-medium text-gray-500 mb-2">
                  Created At
                </label>
                <div className="flex items-center gap-2">
                  <Icon icon="mdi:calendar-plus" className="text-blue-500" />
                  <p className="text-lg font-medium text-gray-900">
                    {moment(submission.createdAt).format(
                      "MMMM Do YYYY, h:mm:ss a",
                    )}
                  </p>
                </div>
              </div>
              {submission.updatedAt && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <label className="block text-sm font-medium text-gray-500 mb-2">
                    Last Updated
                  </label>
                  <div className="flex items-center gap-2">
                    <Icon
                      icon="mdi:calendar-edit"
                      className="text-purple-500"
                    />
                    <p className="text-lg font-medium text-gray-900">
                      {moment(submission.updatedAt).format(
                        "MMMM Do YYYY, h:mm:ss a",
                      )}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
