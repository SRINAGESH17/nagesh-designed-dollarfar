import { Dispatch, SetStateAction, useState } from "react";
import { Icon } from "@iconify/react";
import { toast } from "react-toastify";
import { useCancelFreePOCFitCallMutation } from "../../../../redux/features/APIEndpoints/RH/RHFreePOCFitApi";
import RedStar from "../../../../components/UI/RedStar";
import { IFreePOCFitCall } from "./RHFreePOCFitCalls";

type RHCancelFreePOCFitCallProps = {
    setIsCancelMeetModal: Dispatch<SetStateAction<boolean>>;
    cancelMeetId: string | null;
    setCancelMeetId: Dispatch<SetStateAction<string | null>>;
};

type TFreePOCFitApiResponse = {
    success: boolean;
    message: string;
    data: IFreePOCFitCall;
};

export default function RHCancelFreePOCFitCallModal({ setIsCancelMeetModal, cancelMeetId, setCancelMeetId }: RHCancelFreePOCFitCallProps): JSX.Element {

    const [cancellationReason, setCancellationReason] = useState("");

    const [cancelFreePOCFitCall, { isLoading }] = useCancelFreePOCFitCallMutation();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!cancellationReason?.trim()) {
            toast.error("Cancellation Reason is required.");
            return;
        };
        if (cancelMeetId) {
            try {
                const response: TFreePOCFitApiResponse = await cancelFreePOCFitCall({
                    id: cancelMeetId,
                    reason: cancellationReason?.trim(),
                }).unwrap();
                toast.success(response?.message || "Successfully Cancelled the Free POC Fit Call.");
                setCancellationReason("");
                setIsCancelMeetModal(false);
                setCancelMeetId(null);
            } catch (error: any) {
                toast.error(
                    error?.data?.message ??
                    "Something went wrong. Please try again."
                );
            }
        };
    };

    const handleClose = () => {
        setCancellationReason("");
        setIsCancelMeetModal(false);
        setCancelMeetId(null);
    };

    return (
        <div className="modal-bg-styles">
            <div className="rounded-xl bg-white flex flex-col gap-6 p-5 md:p-6 mx-4 w-[550px] max-h-[650px] overflow-y-auto transform transition-all duration-300 ease-out scale-95 modal-animate">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-semibold text-[#12304a]">
                        Cancel Meeting
                    </h2>
                    <Icon
                        icon="proicons:cancel"
                        className="text-2xl cursor-pointer"
                        onClick={handleClose}
                    />
                </div>
                <form
                    className="flex flex-col gap-8"
                    onSubmit={handleSubmit}
                >
                    <div className="flex flex-col gap-1">
                        <label htmlFor="reason" className="text-sm">Reason <RedStar /></label>
                        <textarea
                            placeholder="Enter your reason for cancelling the meeting."
                            className="w-full rounded-lg border px-3 py-2.5 outline-none resize-none placeholder:text-sm text-base"
                            rows={4}
                            minLength={2}
                            maxLength={500}
                            value={cancellationReason}
                            onChange={(e) => setCancellationReason(e.target.value)}
                        />
                    </div>
                    <div className="flex justify-end items-center gap-4">
                        <button
                            className="border outline-none border-gray-200 rounded-md text-base w-28 py-1.5 disabled:cursor-not-allowed"
                            onClick={handleClose}
                            type="button"
                            disabled={isLoading}
                        >
                            Cancel
                        </button>
                        <button
                            className="border outline-none border-gray-200 rounded-md text-base w-28 py-1.5 text-white bg-red-600 disabled:cursor-not-allowed"
                            type="submit"
                            disabled={isLoading}
                        >
                            {isLoading ? "Wait..." : "Submit"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
