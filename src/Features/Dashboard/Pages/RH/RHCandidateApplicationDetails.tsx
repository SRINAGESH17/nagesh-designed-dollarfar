import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Icon } from "@iconify/react";
import moment from "moment";
import RHApplicationStatusBadge from "../../Components/RHApplicationStatusBadge";
import { toast } from "react-toastify";
import {
    actionLabels,
    actionsNeedingReason,
    assessmentLabels,
    candidaturePathLabels,
    TApplicationAction,
    TCandidateApplication,
} from "../../types/rhCandidateApplication.type";
import {
    useAddApplicationInternalNoteMutation,
    useApplyApplicationActionMutation,
    useFetchCandidateApplicationByIdQuery,
    useFetchMainAreasQuery,
    useLazyFetchApplicationFileUrlQuery,
} from "../../../../redux/features/APIEndpoints/RH/RHCandidateApplicationApi";
import { SessionDetailsSkeleton } from "./RHSessionDetails";
import PageNotFound from "../../../../shared/PageNotFound";

export default function RHCandidateApplicationDetails(): JSX.Element {

    const { applicationId } = useParams();
    const navigate = useNavigate();

    const [selectedAction, setSelectedAction] = useState<TApplicationAction | null>(null);
    const [actionText, setActionText] = useState("");
    const [actionError, setActionError] = useState("");
    const [noteText, setNoteText] = useState("");

    const { data, isLoading, refetch } = useFetchCandidateApplicationByIdQuery(applicationId as string);
    const { data: mainAreasData } = useFetchMainAreasQuery(undefined);
    const [applyAction, { isLoading: actionLoading }] = useApplyApplicationActionMutation();
    const [addInternalNote, { isLoading: noteLoading }] = useAddApplicationInternalNoteMutation();
    const [fetchFileUrl, { isFetching: fileLoading }] = useLazyFetchApplicationFileUrlQuery();

    const application: (TCandidateApplication & { allowedActions: TApplicationAction[] }) | undefined = data?.data;

    if (isLoading) {
        return <SessionDetailsSkeleton />;
    };

    if (!application) {
        return <PageNotFound />;
    };

    const isCompany = application.candidaturePath === "offerServiceAsCompany";
    const allowedActions = application.allowedActions ?? [];
    const needsReason = selectedAction ? actionsNeedingReason.includes(selectedAction) : false;
    const mainAreaLabel = mainAreasData?.data?.find((area: { value: string; label: string }) => area.value === application.mainArea)?.label ?? application.mainArea;

    const closeActionPanel = () => {
        setSelectedAction(null);
        setActionText("");
        setActionError("");
    };

    const handleConfirmAction = async () => {
        if (!selectedAction) return;

        if (needsReason && !actionText.trim()) {
            setActionError("A reason is required for this action.");
            return;
        };

        try {
            await applyAction({
                id: application._id,
                action: selectedAction,
                reason: needsReason ? actionText.trim() : undefined,
                note: !needsReason && actionText.trim() ? actionText.trim() : undefined,
            }).unwrap();
            toast.success("Application updated.");
            closeActionPanel();
        } catch (error: any) {
            toast.error(error?.data?.message ?? "Something went wrong. Please try again.");
            if (error?.status === 409) {
                closeActionPanel();
                refetch();
            };
        }
    };

    const handleAddNote = async () => {
        if (!noteText.trim()) return;

        try {
            await addInternalNote({ id: application._id, note: noteText.trim() }).unwrap();
            toast.success("Note added.");
            setNoteText("");
        } catch (error: any) {
            toast.error(error?.data?.message ?? "Something went wrong. Please try again.");
        }
    };

    const handleDownloadFile = async () => {
        if (!application.file) return;

        try {
            const res = await fetchFileUrl({ fileKey: application.file.key, fileName: application.file.fileName }).unwrap();
            window.open(res?.data?.url, "_blank");
        } catch (error: any) {
            toast.error(error?.data?.message ?? "Could not get the download link. Please try again.");
        }
    };

    return (
        <main>
            <button
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 mb-6"
            >
                <Icon icon="mdi:arrow-left" className="text-lg" />
                Back
            </button>

            <div className="mb-6">
                <h1 className="text-2xl font-bold">{application.fullName}</h1>
                <p className="text-gray-500 dark:text-gray-400">
                    {application.referenceNumber} &middot; Submitted {moment(application.createdAt).format("DD/MM/YYYY")}
                </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">

                <div className="lg:col-span-2">
                    <section className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-5 mb-6">
                        <h2 className="font-semibold text-lg mb-4">Applicant</h2>
                        <div className="grid sm:grid-cols-2 gap-x-6">
                            <div className="mb-3">
                                <p className="text-sm text-gray-500 dark:text-gray-400">Full name</p>
                                <p className="font-medium break-words">{application.fullName || "-"}</p>
                            </div>
                            <div className="mb-3">
                                <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                                <p className="font-medium break-words">{application.email || "-"}</p>
                            </div>
                            <div className="mb-3">
                                <p className="text-sm text-gray-500 dark:text-gray-400">Phone</p>
                                <p className="font-medium break-words">{application.phoneNumber || "-"}</p>
                            </div>
                            <div className="mb-3">
                                <p className="text-sm text-gray-500 dark:text-gray-400">Location</p>
                                <p className="font-medium break-words">{[application.city, application.country].filter(Boolean).join(", ") || "-"}</p>
                            </div>
                            <div className="mb-3">
                                <p className="text-sm text-gray-500 dark:text-gray-400">Website / LinkedIn</p>
                                <p className="font-medium break-words">
                                    {application.webLink ? (
                                        <a href={application.webLink} target="_blank" rel="noreferrer" className="text-blue-600">
                                            {application.webLink}
                                        </a>
                                    ) : "-"}
                                </p>
                            </div>
                        </div>
                    </section>

                    <section className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-5 mb-6">
                        <h2 className="font-semibold text-lg mb-4">Application</h2>
                        <div className="grid sm:grid-cols-2 gap-x-6">
                            <div className="mb-3">
                                <p className="text-sm text-gray-500 dark:text-gray-400">Type</p>
                                <p className="font-medium break-words">{candidaturePathLabels[application.candidaturePath] || "-"}</p>
                            </div>
                            <div className="mb-3">
                                <p className="text-sm text-gray-500 dark:text-gray-400">Main area</p>
                                <p className="font-medium break-words">{mainAreaLabel || "-"}</p>
                            </div>
                            <div className="mb-3">
                                <p className="text-sm text-gray-500 dark:text-gray-400">Role / service</p>
                                <p className="font-medium break-words">{application.role || "-"}</p>
                            </div>
                            {isCompany && (
                                <div className="mb-3">
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Company</p>
                                    <p className="font-medium break-words">{application.companyName || "-"}</p>
                                </div>
                            )}
                            {isCompany && (
                                <div className="mb-3">
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Role in the company</p>
                                    <p className="font-medium break-words">{application.representativeRole || "-"}</p>
                                </div>
                            )}
                        </div>
                    </section>

                    <section className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-5 mb-6">
                        <h2 className="font-semibold text-lg mb-4">Success story</h2>
                        <p className="whitespace-pre-line">{application.successStory}</p>
                    </section>

                    <section className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-5 mb-6">
                        <h2 className="font-semibold text-lg mb-4">Self-assessment</h2>
                        {Object.entries(assessmentLabels).map(([key, label]) => (
                            <div key={key} className="mb-3">
                                <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
                                <p className="font-medium break-words">{application.selfAssessment[key as keyof typeof assessmentLabels] || "-"}</p>
                            </div>
                        ))}
                    </section>
                </div>

                <div>
                    <section className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 border-l-4 border-l-teal-600 p-5 mb-6">
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Interview round</p>
                                {application.round === 0 ? (
                                    <p className="text-base font-semibold mt-1">Not started</p>
                                ) : (
                                    <p className="text-3xl font-bold text-teal-600 mt-1">Round {application.round}</p>
                                )}
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Application status</p>
                                <RHApplicationStatusBadge status={application.status} />
                            </div>
                        </div>
                        {application.round > 1 && (
                            <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                                {Array.from({ length: application.round }, (_, index) => index + 1).map((roundNumber) => (
                                    <span
                                        key={roundNumber}
                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${roundNumber === application.round ? "bg-teal-600 text-white" : "border border-gray-300 dark:border-gray-600"}`}
                                    >
                                        Round {roundNumber}: {application.statusHistory.some((item) => item.action === "mark-interviewed" && item.round === roundNumber) ? "Interviewed" : "Invited"}
                                    </span>
                                ))}
                            </div>
                        )}
                    </section>

                    <section className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-5 mb-6">
                        <h2 className="font-semibold text-lg mb-4">Actions</h2>
                        {allowedActions.length === 0 && (
                            <p className="text-gray-500 dark:text-gray-400">No actions available for this status.</p>
                        )}

                        <div className="flex flex-wrap gap-2">
                            {allowedActions.map((action) => (
                                <button
                                    key={action}
                                    onClick={() => setSelectedAction(action)}
                                    className={`rounded-lg px-4 py-2 text-sm text-white ${action === "reject" || action === "cancel" ? "bg-red-600 hover:bg-red-700" : "bg-teal-600 hover:bg-teal-700"}`}
                                >
                                    {actionLabels[action].replace("{round}", String(application.round)).replace("{next}", String(application.round + 1))}
                                </button>
                            ))}
                        </div>

                        {selectedAction && (
                            <div className="mt-4">
                                <p className="font-semibold mb-2">{actionLabels[selectedAction].replace("{round}", String(application.round)).replace("{next}", String(application.round + 1))}</p>
                                <textarea
                                    value={actionText}
                                    onChange={(e) => setActionText(e.target.value)}
                                    rows={3}
                                    placeholder={needsReason ? "Reason (required)" : "Note (optional)"}
                                    className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-700 outline-none resize-none"
                                />
                                {actionError && <p className="text-sm text-red-500 mt-1">{actionError}</p>}
                                <div className="flex gap-2 mt-3">
                                    <button onClick={handleConfirmAction} disabled={actionLoading} className="bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white rounded-lg px-4 py-2 text-sm">
                                        {actionLoading ? "Saving..." : "Confirm"}
                                    </button>
                                    <button onClick={closeActionPanel} className="border rounded-lg px-4 py-2 text-sm">
                                        Close
                                    </button>
                                </div>
                            </div>
                        )}
                    </section>

                    <section className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-5 mb-6">
                        <h2 className="font-semibold text-lg mb-4">File</h2>
                        {application.file ? (
                            <>
                                <p className="font-medium break-words">{application.file.fileName}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                                    {Math.round(application.file.size / 1024)} KB
                                </p>
                                <button onClick={handleDownloadFile} disabled={fileLoading} className="bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white rounded-lg px-4 py-2 text-sm">
                                    {fileLoading ? "Preparing..." : "Download"}
                                </button>
                            </>
                        ) : (
                            <p className="text-gray-500 dark:text-gray-400">No file uploaded.</p>
                        )}
                    </section>

                    <section className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-5 mb-6">
                        <h2 className="font-semibold text-lg mb-4">History</h2>
                        {application.statusHistory.map((item, index) => (
                            <div key={index} className="border-l-2 border-gray-300 dark:border-gray-600 pl-3 mb-4">
                                <p className="font-medium">{item.action === "submit" ? "Submitted" : (actionLabels[item.action as TApplicationAction] ?? item.action).replace("{round}", String(item.round)).replace("{next}", String(item.round))}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {moment(item.actionAt).format("DD/MM/YYYY, h:mm A")}
                                </p>
                                {item.reason && <p className="text-sm mt-1">Reason: {item.reason}</p>}
                                {item.note && <p className="text-sm mt-1">Note: {item.note}</p>}
                            </div>
                        ))}
                    </section>

                    <section className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-5 mb-6">
                        <h2 className="font-semibold text-lg mb-4">Internal notes</h2>
                        {application.internalNotes.length === 0 && (
                            <p className="text-gray-500 dark:text-gray-400 mb-3">No notes yet.</p>
                        )}
                        {application.internalNotes.map((item, index) => (
                            <div key={index} className="mb-3">
                                <p>{item.note}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{moment(item.addedAt).format("DD/MM/YYYY, h:mm A")}</p>
                            </div>
                        ))}
                        <textarea
                            value={noteText}
                            onChange={(e) => setNoteText(e.target.value)}
                            rows={2}
                            placeholder="Add a private note"
                            className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-700 outline-none resize-none"
                        />
                        <button onClick={handleAddNote} disabled={noteLoading} className="mt-2 bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white rounded-lg px-4 py-2 text-sm">
                            {noteLoading ? "Saving..." : "Add note"}
                        </button>
                    </section>
                </div>

            </div>
        </main>
    );
};
