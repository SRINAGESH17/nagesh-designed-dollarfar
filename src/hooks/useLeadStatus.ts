import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { setIsLead } from "../redux/features/LeadSlice/leadSlice";

export default function useLeadStatus() {
  const dispatch = useAppDispatch();
  const { isLead } = useAppSelector((state) => state.lead);

  useEffect(() => {
    const storedLead = localStorage.getItem("isLead");
    if (storedLead === "true") {
      dispatch(setIsLead(true));
    }
  }, []);

  return { isLead };
}
