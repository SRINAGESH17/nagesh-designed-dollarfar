import { useState } from "react";
import { useGetAllConsultationSessoinsQuery } from "../../../redux/features/APIEndpoints/consultationSessionApi/consultationSessionApi";
import { TSession } from "../types/session.type";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react/dist/iconify.js";
import { convertUTCToTimeZone } from "../admin.utils";
import { NotesModal } from "./NotesModal";
import { EmailModal } from "./EmailModal";

export const getContactInfo = (record: TSession) => record.contact || {};

const getSessionStatusColor = (status: string) => {
  switch (status?.toLowerCase()) {
    case "scheduled":
      return "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300";
    case "completed":
      return "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300";
    case "cancelled":
      return "bg-rose-100 dark:bg-rose-900/30 text-rose-800 dark:text-rose-300";
    case "used":
      return "bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300";
    default:
      return "bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300";
  }
};

// Function to check if a session is upcoming
const isUpcomingSession = (session: TSession): boolean => {
  const consultationTime = session?.slot;
  if (!consultationTime) return false;

  const now = new Date();
  const scheduledTime = new Date(consultationTime);

  // Check if session is in the future AND has status "scheduled"
  return scheduledTime >= now && session.status?.toLowerCase() === "scheduled";
};

function BookedSessionsSkeleton() {
  return (
    <>
      {/* Upcoming Sessions Section Skeleton */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-extrabold text-black dark:text-white mb-1">
              Upcoming Consultation Sessions
            </h1>
            <p className="text-sm text-black dark:text-white">
              View and manage upcoming scheduled consultations
            </p>
          </div>
          <div className="h-4 w-48 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
        </div>

        <div className="overflow-x-auto border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-white dark:bg-gray-800">
              <tr>
                {[...Array(4)].map((_, index) => (
                  <th
                    key={index}
                    className="px-6 py-3 text-left text-xs font-medium text-black dark:text-gray-300 uppercase tracking-wider"
                  >
                    <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {[...Array(5)].map((_, rowIndex) => (
                <tr key={rowIndex} className="animate-pulse">
                  {/* Session Column */}
                  <td className="px-6 py-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="h-5 w-28 bg-gray-200 dark:bg-gray-700 rounded"></div>
                        <div className="h-5 w-14 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      </div>
                      <div className="h-6 w-20 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <div className="h-4 w-16 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    </div>
                  </td>

                  {/* Client Column */}
                  <td className="px-6 py-4">
                    <div className="space-y-3">
                      <div className="h-5 w-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <div className="h-4 w-40 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <div className="h-4 w-28 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    </div>
                  </td>

                  {/* Scheduled Time Column */}
                  <td className="px-6 py-4">
                    <div className="space-y-3">
                      <div className="h-5 w-40 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <div className="h-4 w-20 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    </div>
                  </td>

                  {/* Actions Column */}
                  <td className="px-6 py-4">
                    <div className="space-y-3">
                      <div className="h-10 w-full bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <div className="flex gap-2">
                        <div className="flex-1 h-9 bg-gray-200 dark:bg-gray-700 rounded"></div>
                        <div className="flex-1 h-9 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Completed Sessions Section Skeleton */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-extrabold text-black dark:text-white mb-1">
              Completed Consultation Sessions
            </h1>
            <p className="text-sm text-black dark:text-white">
              View and manage completed scheduled consultations
            </p>
          </div>
          <div className="h-4 w-48 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
        </div>

        <div className="overflow-x-auto border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-white dark:bg-gray-800">
              <tr>
                {[...Array(4)].map((_, index) => (
                  <th
                    key={index}
                    className="px-6 py-3 text-left text-xs font-medium text-black dark:text-gray-300 uppercase tracking-wider"
                  >
                    <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {[...Array(3)].map((_, rowIndex) => (
                <tr key={rowIndex} className="animate-pulse">
                  {/* Session Column */}
                  <td className="px-6 py-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="h-5 w-28 bg-gray-200 dark:bg-gray-700 rounded"></div>
                        <div className="h-5 w-14 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      </div>
                      <div className="h-6 w-20 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <div className="h-4 w-16 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    </div>
                  </td>

                  {/* Client Column */}
                  <td className="px-6 py-4">
                    <div className="space-y-3">
                      <div className="h-5 w-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <div className="h-4 w-40 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <div className="h-4 w-28 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    </div>
                  </td>

                  {/* Scheduled Time Column */}
                  <td className="px-6 py-4">
                    <div className="space-y-3">
                      <div className="h-5 w-40 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <div className="h-4 w-20 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    </div>
                  </td>

                  {/* Actions Column */}
                  <td className="px-6 py-4">
                    <div className="space-y-3">
                      <div className="h-10 w-full bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <div className="flex gap-2">
                        <div className="flex-1 h-9 bg-gray-200 dark:bg-gray-700 rounded"></div>
                        <div className="flex-1 h-9 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

export default function BookedSessions() {
  const [notesModalOpen, setNotesModalOpen] = useState(false);
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [selectedRecordForAction, setSelectedRecordForAction] =
    useState<TSession | null>(null);

  const { data, isLoading } = useGetAllConsultationSessoinsQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });
  const allSessions: TSession[] =
    data?.data.filter((s: TSession) => s.platform === "Dollarfar") || [];

  // Filter only upcoming scheduled sessions
  const upcomingSessions = allSessions.filter(isUpcomingSession);

  // Sort by scheduled time (earliest first)
  const sortedSessions = [...upcomingSessions].sort((a, b) => {
    const timeA = a.slot ? new Date(a.slot).getTime() : 0;
    const timeB = b.slot ? new Date(b.slot).getTime() : 0;
    return timeA - timeB;
  });

  // Calculate completed/past sessions
  const completedSessions = allSessions.filter((session: TSession) => {
    const now = new Date();
    const consultationTime = session.slot;
    if (!consultationTime) return false;

    const scheduledTime = new Date(consultationTime);
    return scheduledTime <= now;
  });

  // Sort by scheduled time (latest first)
  const sortedCompletedSessions = [...completedSessions].sort((a, b) => {
    const timeA = a.slot ? new Date(a.slot).getTime() : 0;
    const timeB = b.slot ? new Date(b.slot).getTime() : 0;
    return timeB - timeA;
  });

  const handleAddNote = async (record: TSession) => {
    setSelectedRecordForAction(record);
    setNotesModalOpen(true);
  };

  const handleEmailModal = async (record: TSession) => {
    setSelectedRecordForAction(record);
    setEmailModalOpen(true);
  };

  // Show skeleton if data is loading
  if (isLoading) {
    return <BookedSessionsSkeleton />;
  }

  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen">
      <section className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-extrabold text-black dark:text-white mb-1">
              Upcoming Consultation Sessions
            </h1>
            <p className="text-sm text-black dark:text-white">
              View and manage upcoming scheduled consultations
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm text-black dark:text-gray-300">
              <span className="font-extrabold text-black dark:text-white">
                {sortedSessions.length}
              </span>{" "}
              upcoming •{" "}
              <span className="font-extrabold text-black dark:text-white">
                {allSessions.length - sortedSessions.length}
              </span>{" "}
              others
            </div>
          </div>
        </div>

        {sortedSessions.length > 0 ? (
          <div className="overflow-x-auto border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm bg-white dark:bg-gray-800">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-white dark:bg-gray-800">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-black dark:text-white uppercase tracking-wider">
                    Session
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-black dark:text-white uppercase tracking-wider">
                    Client
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-black dark:text-white uppercase tracking-wider">
                    Scheduled Time
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-black dark:text-white uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {sortedSessions.map((record: TSession) => {
                  const contactInfo = getContactInfo(record);
                  const consultationTime = record.slot;

                  // Calculate if session is today
                  const isToday = consultationTime
                    ? new Date(consultationTime).toDateString() ===
                      new Date().toDateString()
                    : false;

                  return (
                    <tr
                      key={record._id}
                      className={`hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors ${
                        isToday ? "bg-green-50 dark:bg-green-900/20" : ""
                      }`}
                    >
                      {/* Session */}
                      <td className="px-6 py-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-black dark:text-white">
                              Session #{record.session_number}
                            </span>
                            {isToday && (
                              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-300">
                                Today
                              </span>
                            )}
                          </div>
                          <div
                            className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${getSessionStatusColor(
                              record.status,
                            )}`}
                          >
                            {record.status || "Unknown"}
                          </div>
                          <div className="text-xs text-black dark:text-gray-300">
                            {record.session_duration || 30} min
                          </div>
                        </div>
                      </td>

                      {/* Client */}
                      <td className="px-6 py-4">
                        <div className="space-y-2">
                          <div className="font-extrabold text-black dark:text-white">
                            {contactInfo.name}
                          </div>
                          <div className="text-sm text-black dark:text-gray-300">
                            {contactInfo.email}
                          </div>
                          <div className="text-sm text-black dark:text-gray-300">
                            {contactInfo.phone}
                          </div>
                        </div>
                      </td>

                      {/* Scheduled Time */}
                      <td className="px-6 py-4">
                        <div className="space-y-2">
                          {/* Instructor Local Time  */}
                          <div className="font-bold text-black dark:text-white">
                            <span>
                              {convertUTCToTimeZone(
                                consultationTime,
                                record.consultantTZ_IANA,
                              )}
                            </span>
                            <span className="ml-2 dark:text-gray-300">
                              {record.consultantTZ}
                            </span>
                          </div>
                          {/* Client Local Time */}
                          <div className="text-sm text-black dark:text-gray-300 mt-1">
                            <span>
                              {convertUTCToTimeZone(
                                consultationTime,
                                record.userTZ_IANA,
                              )}
                            </span>
                            <span className="ml-2">{record.userTZ}</span>
                          </div>

                          <div className="text-xs text-black dark:text-gray-400">
                            {record.sessions_remaining} sessions remaining
                          </div>
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-2">
                          <Link to={`session-details/${record._id}`}>
                            <button className="w-full px-4 py-2 bg-black dark:bg-gray-700 text-white rounded-lg hover:bg-blue-900 dark:hover:bg-gray-600 transition-colors font-bold text-sm">
                              View Details
                            </button>
                          </Link>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleAddNote(record)}
                              className="flex-1 px-3 py-2 bg-blue-100 dark:bg-blue-900/30 text-black dark:text-white rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors text-sm font-bold"
                            >
                              Note
                            </button>
                            <button
                              onClick={() => handleEmailModal(record)}
                              className="flex-1 px-3 py-2 bg-blue-100 dark:bg-blue-900/30 text-black dark:text-white rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors text-sm font-bold"
                            >
                              Email
                            </button>
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800">
            <Icon
              icon="mdi:calendar-check"
              className="text-4xl text-black dark:text-gray-400 mx-auto mb-3"
            />
            <h3 className="text-lg font-extrabold text-black dark:text-white mb-1">
              No upcoming sessions
            </h3>
            <p className="text-black dark:text-gray-300 mb-4">
              There are no upcoming consultation sessions scheduled.
            </p>
            <div className="text-sm text-black dark:text-gray-400">
              Total upcoming sessions in system: {allSessions.length}
            </div>
          </div>
        )}

        {/* Notes Modal */}
        {notesModalOpen && (
          <NotesModal
            onClose={() => setNotesModalOpen(false)}
            selectedRecordForAction={selectedRecordForAction as TSession}
          />
        )}

        {/* Email Modal */}
        {emailModalOpen && (
          <EmailModal
            onClose={() => setEmailModalOpen(false)}
            selectedRecordForAction={selectedRecordForAction as TSession}
          />
        )}
      </section>

      <section className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-extrabold text-black dark:text-white mb-1">
              Completed Consultation Sessions
            </h1>
            <p className="text-sm text-black dark:text-white">
              View and manage completed scheduled consultations
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm text-black dark:text-gray-300">
              <span className="font-extrabold text-black dark:text-white">
                {sortedSessions.length}
              </span>{" "}
              upcoming •{" "}
              <span className="font-extrabold text-black dark:text-white">
                {allSessions.length - sortedSessions.length}
              </span>{" "}
              others
            </div>
          </div>
        </div>

        {sortedCompletedSessions.length > 0 ? (
          <div className="overflow-x-auto border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm bg-white dark:bg-gray-800">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-white dark:bg-gray-800">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-black dark:text-white uppercase tracking-wider">
                    Session
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-black dark:text-white uppercase tracking-wider">
                    Client
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-black dark:text-white uppercase tracking-wider">
                    Scheduled Time
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-black dark:text-white uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {sortedCompletedSessions.map((record: TSession) => {
                  const contactInfo = getContactInfo(record);
                  const consultationTime = record.slot;

                  // Calculate if session is today
                  const isToday = consultationTime
                    ? new Date(consultationTime).toDateString() ===
                      new Date().toDateString()
                    : false;

                  return (
                    <tr
                      key={record._id}
                      className={`hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors ${
                        isToday ? "bg-green-50 dark:bg-green-900/20" : ""
                      }`}
                    >
                      {/* Session */}
                      <td className="px-6 py-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-black dark:text-white">
                              Session #{record.session_number}
                            </span>
                            {isToday && (
                              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-300">
                                Today
                              </span>
                            )}
                          </div>
                          <div
                            className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${getSessionStatusColor(
                              record.status,
                            )}`}
                          >
                            {record.status || "Unknown"}
                          </div>
                          <div className="text-xs text-black dark:text-gray-300">
                            {record.session_duration || 30} min
                          </div>
                        </div>
                      </td>

                      {/* Client */}
                      <td className="px-6 py-4">
                        <div className="space-y-2">
                          <div className="font-extrabold text-black dark:text-white">
                            {contactInfo.name}
                          </div>
                          <div className="text-sm text-black dark:text-gray-300">
                            {contactInfo.email}
                          </div>
                          <div className="text-sm text-black dark:text-gray-300">
                            {contactInfo.phone}
                          </div>
                        </div>
                      </td>

                      {/* Scheduled Time */}
                      <td className="px-6 py-4">
                        <div className="space-y-2">
                          {/* Instructor Local Time  */}
                          <div className="font-bold text-black dark:text-white">
                            <span>
                              {convertUTCToTimeZone(
                                consultationTime,
                                record.consultantTZ_IANA,
                              )}
                            </span>
                            <span className="ml-2 dark:text-gray-300">
                              {record.consultantTZ}
                            </span>
                          </div>
                          {/* Client Local Time */}
                          <div className="text-sm text-black dark:text-gray-300 mt-1">
                            <span>
                              {convertUTCToTimeZone(
                                consultationTime,
                                record.userTZ_IANA,
                              )}
                            </span>
                            <span className="ml-2">{record.userTZ}</span>
                          </div>

                          <div className="text-xs text-black dark:text-gray-400">
                            {record.sessions_remaining} sessions remaining
                          </div>
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-2">
                          <Link to={`session-details/${record._id}`}>
                            <button className="w-full px-4 py-2 bg-black dark:bg-gray-700 text-white rounded-lg hover:bg-blue-900 dark:hover:bg-gray-600 transition-colors font-bold text-sm">
                              View Details
                            </button>
                          </Link>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleAddNote(record)}
                              className="flex-1 px-3 py-2 bg-blue-100 dark:bg-blue-900/30 text-black dark:text-white rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors text-sm font-bold"
                            >
                              Note
                            </button>
                            <button
                              onClick={() => handleEmailModal(record)}
                              className="flex-1 px-3 py-2 bg-blue-100 dark:bg-blue-900/30 text-black dark:text-white rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors text-sm font-bold"
                            >
                              Email
                            </button>
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800">
            <Icon
              icon="mdi:calendar-check"
              className="text-4xl text-black dark:text-gray-400 mx-auto mb-3"
            />
            <h3 className="text-lg font-extrabold text-black dark:text-white mb-1">
              No completed sessions
            </h3>
            <p className="text-black dark:text-gray-300 mb-4">
              There are no completed consultation sessions.
            </p>
            <div className="text-sm text-black dark:text-gray-400">
              Total completed sessions in system: {completedSessions.length}
            </div>
          </div>
        )}

        {/* Notes Modal */}
        {notesModalOpen && (
          <NotesModal
            onClose={() => setNotesModalOpen(false)}
            selectedRecordForAction={selectedRecordForAction as TSession}
          />
        )}

        {/* Email Modal */}
        {emailModalOpen && (
          <EmailModal
            onClose={() => setEmailModalOpen(false)}
            selectedRecordForAction={selectedRecordForAction as TSession}
          />
        )}
      </section>
    </div>
  );
}
