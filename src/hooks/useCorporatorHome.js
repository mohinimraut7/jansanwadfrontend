import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMeetings } from "../redux/slices/corporatorHomeSlice";
import { useAuth } from "./useAuth";

// Page उघडल्यावर meetings आणा; token expire झाला असेल तर login वर पाठवा
export function useCorporatorHome() {
  const dispatch = useDispatch();
  const { signOut } = useAuth();
  const { status, errorCode } = useSelector((s) => s.corporatorHome);

  useEffect(() => {
    dispatch(fetchMeetings());
  }, [dispatch]);

  useEffect(() => {
    if (errorCode === 401) signOut();
  }, [errorCode, signOut]);

  return { status, retry: () => dispatch(fetchMeetings()) };
}
