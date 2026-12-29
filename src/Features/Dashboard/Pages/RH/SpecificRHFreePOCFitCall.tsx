import { useNavigate, useParams } from "react-router-dom";
import { Icon } from "@iconify/react";
import { useGetSingleFreePOCFitCallQuery, useMarkFreePOCFitCallAsCompletedMutation } from "../../../../redux/features/APIEndpoints/RH/RHFreePOCFitApi";
import { IFreePOCFitCall, sessionStatusStyles } from "./RHFreePOCFitCalls";
import { convertUTCToTimeZone } from "../../admin.utils";
import { formatDate, SessionDetailsSkeleton } from "./RHSessionDetails";
import { getCountryLabel } from "../../../../utils/getCountryLabel";
import { toast } from "react-toastify";

export default function SpecificRHFreePOCFitCall(): JSX.Element {

    const navigate = useNavigate();

    const { pocId } = useParams();

    const { data: specificRHFreePOCFitData, isLoading } = useGetSingleFreePOCFitCallQuery(pocId);

    const [updateMeetAsCompleted, { isLoading: markCompletedLoader }] = useMarkFreePOCFitCallAsCompletedMutation();

    const record: IFreePOCFitCall = specificRHFreePOCFitData?.data || ({} as IFreePOCFitCall);

    const handleMarkAsCompleted = async () => {
        try {
            await updateMeetAsCompleted({ id: pocId }).unwrap();
            toast.success("Meeting Marked as Completed.");
            navigate("/rh-dashboard/poc-fit-calls");
        } catch (error: any) {
            toast.error(
                error?.data?.message ??
                "Something went wrong. Please try again."
            );
        }
    };

    if (isLoading) {
        return <SessionDetailsSkeleton />;
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <div>
                <button
                    onClick={() => navigate(-1)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 mb-6"
                >
                    <Icon icon="mdi:arrow-left" className="text-lg" />
                    Back
                </button>

                <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden">
                    <div className="bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 px-6 py-6 flex items-start justify-between gap-4 flex-wrap">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                            <div className="flex-1">
                                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                                    Rao Movva's Consultation
                                </h1>
                                <div className="flex flex-wrap items-center gap-3 text-sm">
                                    <div
                                        className={`inline-flex items-center px-3 py-1.5 rounded-lg border ${sessionStatusStyles[
                                            record.status
                                        ]}`}
                                    >
                                        <Icon
                                            icon={
                                                record.status === "scheduled"
                                                    ? "mdi:calendar-clock"
                                                    : record.status === "completed"
                                                        ? "mdi:check-circle"
                                                        : record.status === "cancelled"
                                                            ? "mdi:close-circle"
                                                            : "mdi:information"
                                            }
                                            className="mr-1.5"
                                        />
                                        <span className="font-medium capitalize">
                                            {record.status || "Not specified"}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-lg">
                                        <Icon
                                            icon="mdi:calendar"
                                            className="text-gray-600 dark:text-gray-400"
                                        />
                                        <span className="text-gray-700 dark:text-gray-300">
                                            {record.slot
                                                ? `Scheduled for: ${convertUTCToTimeZone(
                                                    record.slot,
                                                    record.consultantTZ_IANA,
                                                )}`
                                                : "Not scheduled"}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-lg">
                                        <Icon
                                            icon="mdi:clock-outline"
                                            className="text-gray-600 dark:text-gray-400"
                                        />
                                        <span className="text-gray-700 dark:text-gray-300">
                                            Duration: {record?.sessionDuration || 30} minutes
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button
                            className="text-white bg-black rounded-md w-40 text-sm h-10 disabled:cursor-not-allowed"
                            type="button"
                            disabled={markCompletedLoader || record?.status !== "scheduled"}
                            onClick={handleMarkAsCompleted}
                        >
                            {markCompletedLoader ? "Wait..." : "Mark As Completed"}
                        </button>
                    </div>

                    <div className="p-6 space-y-6">

                        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-5 border border-gray-200 dark:border-gray-700">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 bg-gray-900 rounded-lg">
                                    <Icon icon="mdi:account-box" className="text-xl text-white" />
                                </div>
                                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    Contact Information
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                <div className="bg-white dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                                    <div className="flex items-center gap-3 mb-3">
                                        <Icon
                                            icon="mdi:account"
                                            className="text-gray-600 dark:text-gray-400"
                                        />
                                        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                            Full Name
                                        </h3>
                                    </div>
                                    <p className="text-base font-semibold text-gray-900 dark:text-white">
                                        {record.fullName}
                                    </p>
                                </div>

                                <div className="bg-white dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                                    <div className="flex items-center gap-3 mb-3">
                                        <Icon
                                            icon="mdi:email"
                                            className="text-gray-600 dark:text-gray-400"
                                        />
                                        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                            Email Address
                                        </h3>
                                    </div>
                                    <p className="text-base font-semibold text-gray-900 dark:text-white break-all">
                                        {record.email}
                                    </p>
                                </div>

                                <div className="bg-white dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                                    <div className="flex items-center gap-3 mb-3">
                                        <Icon
                                            icon="mdi:phone"
                                            className="text-gray-600 dark:text-gray-400"
                                        />
                                        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                            Phone Number
                                        </h3>
                                    </div>
                                    <p className="text-base font-semibold text-gray-900 dark:text-white">
                                        {record.mobileNumber}
                                    </p>
                                </div>

                                <div className="bg-white dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                                    <div className="flex items-center gap-3 mb-3">
                                        <Icon
                                            icon="mdi:earth"
                                            className="text-gray-600 dark:text-gray-400"
                                        />
                                        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                            Residence
                                        </h3>
                                    </div>
                                    <p className="text-base font-semibold text-gray-900 dark:text-white">
                                        {getCountryLabel(record.country) ?? "Not specified"}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-5 border border-gray-200 dark:border-gray-700">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 bg-gray-900 rounded-lg">
                                    <Icon
                                        icon="mdi:clock-outline"
                                        className="text-xl text-white"
                                    />
                                </div>
                                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    Time Zone Information
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-white dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                                    <div className="flex items-center gap-3 mb-3">
                                        <Icon
                                            icon="mdi:account-clock"
                                            className="text-gray-600 dark:text-gray-400"
                                        />
                                        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                            User Time Zone
                                        </h3>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-base font-semibold text-gray-900 dark:text-white">
                                            {record.user_TZ || "Not specified"}
                                        </p>
                                    </div>
                                </div>

                                <div className="bg-white dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                                    <div className="flex items-center gap-3 mb-3">
                                        <Icon
                                            icon="mdi:briefcase-clock"
                                            className="text-gray-600 dark:text-gray-400"
                                        />
                                        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                            Consultant Time Zone
                                        </h3>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-base font-semibold text-gray-900 dark:text-white">
                                            {record.consultant_TZ || "Not specified"}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-5 border border-gray-200 dark:border-gray-700">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 bg-gray-900 rounded-lg">
                                    <Icon
                                        icon="mdi:calendar-text"
                                        className="text-xl text-white"
                                    />
                                </div>
                                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    Session Details
                                </h2>
                            </div>

                            <div className="bg-white dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                                <div className="flex items-center gap-3 mb-3">
                                    <Icon
                                        icon="mdi:calendar-clock"
                                        className="text-gray-600 dark:text-gray-400"
                                    />
                                    <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                        Scheduled Slot
                                    </h3>
                                </div>
                                <p className="text-base font-semibold text-gray-900 dark:text-white">
                                    {convertUTCToTimeZone(
                                        record.slot,
                                        record.consultantTZ_IANA,
                                    )}
                                </p>
                            </div>

                            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-white dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                                    <div className="flex items-center gap-3 mb-3">
                                        <Icon
                                            icon="mdi:calendar-plus"
                                            className="text-gray-600 dark:text-gray-400"
                                        />
                                        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                            Created Date
                                        </h3>
                                    </div>
                                    <p className="text-base font-semibold text-gray-900 dark:text-white">
                                        {record.createdAt
                                            ? formatDate(record.createdAt)
                                            : "Not specified"}
                                    </p>
                                </div>

                                <div className="bg-white dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                                    <div className="flex items-center gap-3 mb-3">
                                        <Icon
                                            icon="mdi:account-cancel"
                                            className="text-gray-600 dark:text-gray-400"
                                        />
                                        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                            Deletion Status
                                        </h3>
                                    </div>
                                    <div
                                        className={`inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-medium border ${record.isDeleted
                                            ? "bg-rose-100 text-rose-800 border-rose-200"
                                            : "bg-emerald-100 text-emerald-800 border-emerald-200"
                                            }`}
                                    >
                                        <Icon
                                            icon={
                                                record.isDeleted ? "mdi:delete" : "mdi:check-circle"
                                            }
                                            className="mr-2"
                                        />
                                        {record.isDeleted ? "Deleted" : "Active"}
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-700 mt-4">
                                <div className="flex items-center gap-3 mb-3">
                                    <Icon
                                        icon="material-symbols:topic-outline"
                                        className="text-gray-600 dark:text-gray-400"
                                    />
                                    <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                        Discussion Topic
                                    </h3>
                                </div>
                                <p className="text-base font-semibold text-gray-900 dark:text-white">
                                    {record.discussionTopic}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
