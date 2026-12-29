import RedStar from "../../../../components/UI/RedStar";
import ConsultationScheduleForm from "../../Components/ConsultationScheduleForm";
import { Icon } from "@iconify/react";

export default function RHConsultationSession(): JSX.Element {
    return (
        <main>
            <div className="space-y-2">
                <h2 className="text-xl font-bold dark:text-white">
                    Consultation Time Slots Configuration
                </h2>
                <p className="text-gray-400 text-sm">One availability pool · Two session types</p>
            </div>
            <div className="border border-teal-500 rounded-xl px-5 py-4 my-6">
                <div className="flex items-center gap-2 flex-wrap">
                    <label htmlFor="sessionType" className="font-semibold dark:text-white">Session Types <RedStar /></label>
                    <span className="text-teal-500 text-sm bg-teal-50 rounded-full w-28 py-1.5 text-center">New Session</span>
                </div>
                <div className="space-y-4 mt-4">
                    <div className="flex items-center justify-between gap-4 flex-wrap border border-gray-200 rounded-xl px-4 py-3">
                        <div className="flex items-center gap-3">
                            <div className="bg-[#EEF5FF] rounded-md p-2">
                                <Icon
                                    className="text-[#7D4F5A] text-lg"
                                    icon="ion:bag"
                                />
                            </div>
                            <div className="space-y-1">
                                <p className="font-semibold">Guided Consultation</p>
                                <p className="text-gray-500 text-sm">30 minutes · Payment required at booking · Existing Stripe checkout flow — unchanged
                                </p>
                            </div>
                        </div>
                        <span className="text-base font-semibold">$199</span>
                    </div>

                    <div className="flex items-center justify-between gap-4 flex-wrap border border-teal-400 rounded-xl px-4 py-3 bg-[#EBF7F7] dark:bg-[#1F2937]">
                        <div className="flex items-center gap-3">
                            <div className="bg-[#C6E8E8] rounded-md p-2">
                                <Icon
                                    className="text-red-800 text-lg"
                                    icon="material-symbols:call"
                                />
                            </div>
                            <div className="space-y-1">
                                <p className="font-semibold">POC Fit Call</p>
                                <p className="text-gray-500 text-sm">Displayed as 15 minutes · Calendar hold: 30-minute slot (labels only — same grid) · No payment step · Never invokes Stripe
                                </p>
                            </div>
                        </div>
                        <span className="text-base font-semibold text-teal-500">Free</span>
                    </div>

                    <div className="rounded-xl px-4 py-3 bg-[#F1F3F4] dark:bg-[#1F2937] text-gray-500 text-sm border border-l-4 border-l-black dark:border-l-white rounded-tl-xl rounded-bl-xl">
                        <p>Both types draw on the working hours, breaks, and blocked dates configured below. A slot booked in either type becomes unavailable in both.</p>
                    </div>
                </div>
            </div>
            <ConsultationScheduleForm />
        </main>
    );
};
