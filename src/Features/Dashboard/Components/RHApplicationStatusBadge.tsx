import { statusLabels, TApplicationStatus } from "../types/rhCandidateApplication.type";

const statusColors: Record<TApplicationStatus, string> = {
    new: "bg-blue-100 text-blue-800",
    interview_invited: "bg-orange-100 text-orange-800",
    interviewed: "bg-purple-100 text-purple-800",
    selected: "bg-green-100 text-green-800",
    completed: "bg-gray-200 text-gray-800",
    rejected: "bg-rose-100 text-rose-800",
    cancelled: "bg-gray-100 text-gray-800",
};

export default function RHApplicationStatusBadge({ status }: { status: TApplicationStatus }) {

    const expectedLabel = statusLabels.find((s) => s.value === status)?.label;

    return (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[status]}`}>
            {expectedLabel}
        </span>
    );
}
