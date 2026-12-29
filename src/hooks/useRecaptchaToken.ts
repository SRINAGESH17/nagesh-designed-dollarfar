import { useCallback } from "react";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";

export function useRecaptchaToken() {

    const { executeRecaptcha } = useGoogleReCaptcha();

    const getGooglRecaptchaToken = useCallback(async (actionName = "df_form_submit"): Promise<string> => {
        if (!executeRecaptcha) {
            throw new Error("reCAPTCHA has not loaded yet. Please try again.");
        };
        return await executeRecaptcha(actionName);
    }, [executeRecaptcha]);

    return getGooglRecaptchaToken;

};