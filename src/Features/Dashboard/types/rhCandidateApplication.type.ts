export type TApplicationStatus =
    | "new"
    | "interview_invited"
    | "interviewed"
    | "selected"
    | "completed"
    | "rejected"
    | "cancelled";

export type TApplicationAction =
    | "invite-interview"
    | "mark-interviewed"
    | "select"
    | "reject"
    | "complete"
    | "cancel";

export const statusLabels = [
    { value: "new", label: "New" },
    { value: "interview_invited", label: "Interview invited" },
    { value: "interviewed", label: "Interviewed" },
    { value: "selected", label: "Selected" },
    { value: "completed", label: "Completed" },
    { value: "rejected", label: "Rejected" },
    { value: "cancelled", label: "Cancelled" },
];

// {round} is the current interview round and {next} is the round the action moves to.
// Replace them where the label is shown, for example label.replace("{round}", "2").
export const actionLabels: Record<TApplicationAction, string> = {
    "invite-interview": "Invite for Round {next} interview",
    "mark-interviewed": "Mark Round {round} as interviewed",
    select: "Select candidate after Round {round}",
    reject: "Reject candidate",
    complete: "Mark as completed",
    cancel: "Cancel application",
};

// These actions must have a reason.
export const actionsNeedingReason: TApplicationAction[] = ["reject", "cancel"];

export const candidaturePathLabels: Record<string, string> = {
    roleApply: "Apply for a role",
    offerServiceAsIndividual: "Offer services as an individual",
    offerServiceAsCompany: "Offer services as a company",
};

export const assessmentLabels = {
    understandNeedsOfCustomer: "Understand what the customer needs",
    makeItEasy: "Make it easy for the customer",
    keepYourWord: "Keep your word",
    ownTheOutcome: "Own the outcome",
    recoverWithCare: "Recover with care",
    keepImproving: "Keep improving",
};

export type TCandidateApplication = {
    _id: string;
    referenceNumber: string;
    candidaturePath: string;
    mainArea: string;
    role?: string;
    companyName?: string;
    representativeRole?: string;
    fullName: string;
    email: string;
    phoneNumber: string;
    city: string;
    country: string;
    webLink?: string;
    successStory: string;
    selfAssessment: Record<keyof typeof assessmentLabels, string>;
    file?: { key: string; fileName: string; size: number };
    status: TApplicationStatus;
    round: number;
    statusHistory: {
        action: string;
        fromStatus?: TApplicationStatus;
        toStatus: TApplicationStatus;
        round: number;
        note?: string;
        reason?: string;
        actionAt: string;
    }[];
    internalNotes: { note: string; addedAt: string }[];
    createdAt: string;
};
