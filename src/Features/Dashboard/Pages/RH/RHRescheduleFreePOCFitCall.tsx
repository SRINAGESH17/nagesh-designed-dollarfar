import { Icon } from "@iconify/react";
import { useNavigate, useParams } from "react-router-dom";
import { useGetSingleFreePOCFitCallQuery, useRescheduleFreePOCFitCallMutation } from "../../../../redux/features/APIEndpoints/RH/RHFreePOCFitApi";
import { IFreePOCFitCall } from "./RHFreePOCFitCalls";
import Select, { SingleValue } from "react-select";
import { reactSelectCustomStyles } from "../../../../shared/customStyles";
import { countryOptions } from "../../../../utils/countryOptions";
import RedStar from "../../../../components/UI/RedStar";
import { useEffect, useState } from "react";
import timezoneMap from "../../../Tools/Pages/RetirementCalculator/timezone.json";
import { useGetScheduleConfigSlotsQuery } from "../../../../redux/features/APIEndpoints/ScheduleConfigApi/ShceduleConfigApi";
import { Clock } from "lucide-react";
import moment from "moment";
import { Tooltip } from "antd";
import { toast } from "react-toastify";

function RHRescheduleFreePOCFitCallSkeleton() {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 animate-pulse">

            {/* Back Button */}
            <div className="h-10 w-24 bg-gray-300 dark:bg-gray-700 rounded-lg mb-6" />

            <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 space-y-8">

                {/* Header */}
                <div>
                    <div className="h-7 w-64 bg-gray-300 dark:bg-gray-700 rounded mb-3" />
                    <div className="h-4 w-96 bg-gray-200 dark:bg-gray-800 rounded" />
                </div>

                {/* Basic Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {Array.from({ length: 5 }).map((_, index) => (
                        <div key={index} className="space-y-2">
                            <div className="h-4 w-28 bg-gray-300 dark:bg-gray-700 rounded" />
                            <div className="h-11 w-full bg-gray-200 dark:bg-gray-800 rounded-lg" />
                        </div>
                    ))}
                </div>

                {/* Discussion */}
                <div className="space-y-2">
                    <div className="h-4 w-40 bg-gray-300 dark:bg-gray-700 rounded" />
                    <div className="h-28 w-full bg-gray-200 dark:bg-gray-800 rounded-lg" />
                </div>

                {/* Meeting Section */}
                <div className="border rounded-xl p-6 space-y-6">

                    <div className="h-6 w-56 bg-gray-300 dark:bg-gray-700 rounded" />

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                        {/* Timezone */}
                        <div className="space-y-2">
                            <div className="h-4 w-32 bg-gray-300 dark:bg-gray-700 rounded" />
                            <div className="h-11 bg-gray-200 dark:bg-gray-800 rounded-lg" />
                        </div>

                        {/* Date */}
                        <div className="space-y-2">
                            <div className="h-4 w-20 bg-gray-300 dark:bg-gray-700 rounded" />
                            <div className="h-11 bg-gray-200 dark:bg-gray-800 rounded-lg" />
                        </div>

                        {/* Slots */}
                        <div className="col-span-2 space-y-4">

                            <div className="h-4 w-32 bg-gray-300 dark:bg-gray-700 rounded" />

                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                                {Array.from({ length: 8 }).map((_, index) => (
                                    <div
                                        key={index}
                                        className="h-12 rounded-lg bg-gray-200 dark:bg-gray-800"
                                    />
                                ))}

                            </div>

                            <div className="h-4 w-80 bg-gray-200 dark:bg-gray-800 rounded" />

                        </div>

                    </div>

                </div>

                {/* Reason */}
                <div className="space-y-2">
                    <div className="h-4 w-40 bg-gray-300 dark:bg-gray-700 rounded" />
                    <div className="h-28 w-full bg-gray-200 dark:bg-gray-800 rounded-lg" />
                </div>

                {/* Buttons */}
                <div className="flex justify-end gap-4">
                    <div className="h-11 w-28 bg-gray-300 dark:bg-gray-700 rounded-lg" />
                    <div className="h-11 w-40 bg-gray-300 dark:bg-gray-700 rounded-lg" />
                </div>

            </div>

        </div>
    );
}

type TimezoneOption = {
    label: string;
    value: string;
};

const timeZoneOptions = timezoneMap.map((tz) => ({
    label: tz.tz_windows,
    value: tz.tz_iana,
}));

type CountryOption = {
    label: string;
    value: string;
};

export type TFreePOCFitApiResponse = {
    success: boolean;
    message: string;
    data: IFreePOCFitCall;
};

export default function RHRescheduleFreePOCFitCall(): JSX.Element {

    const navigate = useNavigate();

    const { rescheduleId } = useParams();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [mobileNumber, setMobileNumber] = useState("");
    const [selectedCountry, setSelectedCountry] = useState<CountryOption | null>(null);
    const [state, setState] = useState("");
    const [selectedTimeZone, setSelectedTimeZone] = useState<TimezoneOption | null>(null);
    const [discussionTopic, setDiscussionTopic] = useState("");
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedSlot, setSelectedSlot] = useState<Date | string>("");
    const [rescheduleReason, setRescheduleReason] = useState("");

    const { data: singleRHFreePOCFitData, isLoading } = useGetSingleFreePOCFitCallQuery(rescheduleId);

    const { data: slotsData, isLoading: slotsLoader } = useGetScheduleConfigSlotsQuery(selectedDate, {
        skip: !selectedDate,
        refetchOnMountOrArgChange: true,
    });

    const [rescheduleFreePOCCall, { isLoading: rescheduleLoader }] = useRescheduleFreePOCFitCallMutation();

    const record: IFreePOCFitCall = singleRHFreePOCFitData?.data || ({} as IFreePOCFitCall);

    console.log("Record", record);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (
            !mobileNumber.trim() ||
            !selectedCountry?.value ||
            !state.trim() ||
            !discussionTopic.trim() ||
            !selectedTimeZone?.value ||
            !selectedSlot ||
            !rescheduleReason?.trim()
        ) {
            toast.error("Please fill all the required fields.");
            return;
        }
        const payload = {
            mobileNumber: mobileNumber.trim(),
            country: selectedCountry?.value,
            state: state.trim(),
            discussionTopic: discussionTopic.trim(),
            slot: selectedSlot,
            user_TZ: selectedTimeZone?.label,
            userTZ_IANA: selectedTimeZone?.value,
            rescheduledReason: rescheduleReason?.trim(),
        };
        try {
            const response: TFreePOCFitApiResponse = await rescheduleFreePOCCall({
                id: record?._id,
                payload,
            }).unwrap();
            toast.success(response?.message || "Successfully Rescheduled the Free POC Fit Call.");
            navigate("/rh-dashboard/poc-fit-calls");
        } catch (error: any) {
            toast.error(
                error?.data?.message ??
                "Something went wrong. Please try again."
            );
        }
    };

    const handleTimeZoneChange = (
        val: SingleValue<TimezoneOption>
    ) => {
        setSelectedTimeZone(val);
    };

    const handleSlotsChange = (s: string) => {
        setSelectedSlot(s);
    };

    const handleDateChange = (e: any) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const selected = new Date(e.target.value);
        selected.setHours(0, 0, 0, 0);
        if (selected <= today) {
            toast.error("Selected date should not be in the past.");
            setSelectedSlot("");
            return;
        };
        setSelectedDate(e.target.value);
        setSelectedSlot("");
    };

    useEffect(() => {
        if (!record) return;
        setName(record.fullName ?? "");
        setEmail(record.email ?? "");
        setMobileNumber(record.mobileNumber ?? "");
        setSelectedCountry(
            countryOptions.find(
                (item) => item.value === record.country
            ) || null
        );
        setState(record.state ?? "");
        setDiscussionTopic(record.discussionTopic ?? "");
        setSelectedTimeZone(
            timeZoneOptions.find(
                (tz) => tz.value === record.userTZ_IANA
            ) || null
        );
        const formattedDate =
            typeof record.slot === "string"
                ? record?.slot?.split("T")?.[0]
                : record?.slot?.toISOString()?.split("T")?.[0];
        setSelectedDate(formattedDate);
        setSelectedSlot(record.slot);
        setRescheduleReason(record.rescheduledReason ?? "");
    }, [record]);

    if (isLoading) {
        return (
            <RHRescheduleFreePOCFitCallSkeleton />
        );
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <button
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 mb-6"
            >
                <Icon icon="mdi:arrow-left" className="text-lg" />
                Back
            </button>
            <form className="space-y-8 p-6 bg-white shadow-md dark:bg-gray-900 dark:border-t" onSubmit={handleSubmit}>

                <div>
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                        Booking Details
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                        Update the booking information and choose a new meeting slot.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div className="flex flex-col gap-1">
                        <label className="text-sm" htmlFor="fullName">
                            Full Name <RedStar />
                        </label>

                        <input
                            value={name}
                            disabled
                            className="w-full rounded-lg border bg-gray-100 dark:bg-gray-800 px-3 py-2.5"
                        />
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-sm" htmlFor="email">
                            Email <RedStar />
                        </label>

                        <input
                            value={email}
                            disabled
                            className="w-full rounded-lg border bg-gray-100 dark:bg-gray-800 px-3 py-2.5"
                        />
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-sm" htmlFor="mobileNumber">
                            Mobile Number <RedStar />
                        </label>
                        <input
                            type="text"
                            value={mobileNumber}
                            placeholder="Enter mobile number"
                            onChange={(e) => {
                                const value = e.target.value;
                                if (/^\+?\d*$/.test(value)) {
                                    setMobileNumber(value)
                                };
                            }}
                            className="w-full rounded-lg border px-3 py-2.5 outline-none dark:bg-gray-800"
                        />
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-sm" htmlFor="country">
                            Country <RedStar />
                        </label>
                        <Select
                            options={countryOptions}
                            value={selectedCountry?.value ? selectedCountry : null}
                            placeholder="Select Country"
                            onChange={(value) => setSelectedCountry(value)}
                            styles={reactSelectCustomStyles}
                            isClearable
                        />
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-sm" htmlFor="state">
                            State <RedStar />
                        </label>
                        <input
                            placeholder="Enter state"
                            value={state}
                            onChange={(e) => setState(e.target.value)}
                            className="w-full rounded-lg border px-3 py-2.5 outline-none dark:bg-gray-800"
                        />
                    </div>

                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm" htmlFor="discussionTopic">
                        Discussion Topic <RedStar />
                    </label>
                    <textarea
                        rows={4}
                        value={discussionTopic}
                        placeholder="Enter discussion topic"
                        onChange={(e) => setDiscussionTopic(e.target.value)}
                        className="w-full rounded-lg border px-3 py-2.5 resize-none outline-none dark:bg-gray-800"
                    />
                </div>

                {/* New Meeting */}
                <div className="border rounded-xl p-6 bg-gray-50 dark:bg-gray-800">
                    <h3 className="font-semibold text-lg mb-6">
                        Select New Meeting Time
                    </h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* User Time Zone */}
                        <div className="flex flex-col gap-1">
                            <label className="text-sm" htmlFor="user-time_zone">
                                User Time Zone <RedStar />
                            </label>
                            <Select
                                options={timeZoneOptions}
                                value={selectedTimeZone?.value ? selectedTimeZone : null}
                                onChange={handleTimeZoneChange}
                                styles={reactSelectCustomStyles}
                                placeholder="Select TimeZone"
                            />
                        </div>

                        <div className="flex flex-col gap-1">
                            <label className="text-sm" htmlFor="date">
                                Date <RedStar />
                            </label>
                            <input
                                type="date"
                                value={selectedDate}
                                className="w-full rounded-lg border px-3 py-2.5 outline-none dark:bg-gray-800"
                                onChange={handleDateChange}
                            />
                        </div>

                        <div className="col-span-2">
                            {selectedDate && (
                                <div className="flex flex-col gap-1">

                                    <label className="text-[#12304a] dark:text-white text-base font-semibold">
                                        Available Slots <RedStar />
                                    </label>
                                    {slotsLoader && (
                                        <p className="font-bold text-lg dark:text-gray-300 text-center">
                                            Loading...
                                        </p>
                                    )}
                                    {slotsData?.data?.length === 0 && (
                                        <p className="text-black dark:text-white py-4 text-center w-full">
                                            No slot is available for this date.
                                        </p>
                                    )}
                                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                                        {(
                                            slotsData?.data?.map(
                                                (
                                                    slot: {
                                                        utc: string;
                                                        available: boolean;
                                                        providerTime: string;
                                                    },
                                                    index: number,
                                                ) => (
                                                    <Tooltip
                                                        title={
                                                            !slot.available
                                                                ? "This is already booked!"
                                                                : ""
                                                        }
                                                        key={index}
                                                    >
                                                        <button
                                                            type="button"
                                                            className={`rounded-md text-sm px-3 py-2.5 ${selectedSlot === slot?.utc
                                                                ? "bg-teal-500 text-white"
                                                                : !slot?.available
                                                                    ? "bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed"
                                                                    : "border border-black/20 dark:border-teal-100"
                                                                }`}
                                                            onClick={() => handleSlotsChange(slot?.utc)}
                                                            disabled={!slot?.available}
                                                        >
                                                            <div className="flex items-center gap-2 justify-center">
                                                                <Clock
                                                                    className={`${selectedSlot === slot.utc
                                                                        ? "text-white"
                                                                        : "text-gray-500 dark:text-gray-400"
                                                                        }`}
                                                                    size={18}
                                                                />
                                                                <p className="dark:text-gray-300">
                                                                    {moment(slot?.utc).format("LT")}
                                                                </p>
                                                            </div>
                                                        </button>
                                                    </Tooltip>
                                                ),
                                            )
                                        )}
                                    </div>

                                    <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm">
                                        ☝️ Choose an available time slot for your consultation.
                                        Gray slots are already booked.
                                    </p>
                                </div>
                            )}
                        </div>

                    </div>

                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm">
                        Reschedule Reason <RedStar />
                    </label>
                    <textarea
                        rows={4}
                        value={rescheduleReason}
                        placeholder="Enter reschedule reason"
                        onChange={(e) => setRescheduleReason(e.target.value)}
                        className="w-full rounded-lg border px-3 py-2.5 resize-none outline-none dark:bg-gray-800"
                    />

                </div>

                <div className="flex justify-end gap-4">
                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="px-6 py-2.5 rounded-lg border disabled:cursor-not-allowed"
                        disabled={rescheduleLoader}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="px-8 py-2.5 rounded-lg bg-teal-600 text-white disabled:cursor-not-allowed"
                        disabled={rescheduleLoader}
                    >
                        {rescheduleLoader ? "Loading" : "Save Changes"}
                    </button>
                </div>
            </form>
        </div>
    );
};
