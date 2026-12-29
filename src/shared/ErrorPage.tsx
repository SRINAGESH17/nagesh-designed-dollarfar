import { isRouteErrorResponse, useRouteError } from "react-router-dom";
import { Icon } from "@iconify/react";

function getErrorDetails(error: unknown): string {
    if (isRouteErrorResponse(error)) {
        return `${error.status} ${error.statusText}`.trim();
    }
    if (error instanceof Error) {
        return error.message;
    }
    return typeof error === "string" ? error : "";
};

export default function ErrorPage(): JSX.Element {

    const error = useRouteError();
    const details = getErrorDetails(error);

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#f6f8fb] px-4 py-12 dark:bg-[#0f172a]">
            <div className="w-full max-w-xl bg-white dark:bg-[#1e293b] rounded-[18px] overflow-hidden border border-[rgba(18,48,74,.14)] dark:border-gray-700 shadow-soft text-center">
                <div className="h-2 bg-gradient-to-r from-[#1ca8a8] to-[rgba(28,168,168,0.6)]"></div>

                <div className="p-6 md:p-10">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EBF7F7] text-[#1ca8a8]">
                        <Icon icon="ep:warning-filled" width="36" height="36" />
                    </div>
                    <h1 className="mt-5 text-2xl md:text-3xl font-bold text-[#12304a] dark:text-white font-heading">
                        Something went wrong
                    </h1>
                    <p className="mt-3 text-base text-[#5b6b7a] dark:text-gray-400">
                        An unexpected error occurred. Please try again, or return to the home page.
                    </p>

                    {import.meta.env.DEV && details && (
                        <p className="mt-4 break-words rounded-md border border-[rgba(18,48,74,.14)] bg-[#f6f8fb] px-3 py-2 text-left text-sm text-[#5b6b7a] dark:border-gray-700 dark:bg-[#0f172a] dark:text-gray-400">
                            {details}
                        </p>
                    )}

                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                        <button
                            type="button"
                            onClick={() => window.location.reload()}
                            className="flex items-center gap-2 rounded-button bg-teal-600 px-4 md:px-6 py-3 font-bold text-white transition hover:bg-teal-700 active:scale-95 text-sm md:text-base"
                        >
                            <Icon icon="ep:refresh-right" className="text-base" />
                            <span>Try Again</span>
                        </button>
                        <a
                            href="/"
                            className="flex items-center gap-2 rounded-button border border-[rgba(18,48,74,.25)] px-4 md:px-6 py-3 font-bold text-[#12304a] transition hover:bg-[#f6f8fb] active:scale-95 dark:border-gray-500 dark:text-blue-100 dark:hover:bg-[#0f172a] text-sm md:text-base"
                        >
                            <Icon icon="ep:house" className="text-base" />
                            <span>Go to Home</span>
                        </a>
                    </div>
                </div>
            </div>
        </main>
    );
};
