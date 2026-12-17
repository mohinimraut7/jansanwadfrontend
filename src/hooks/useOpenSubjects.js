import { useNavigate } from "react-router-dom";

// Meetings page सारखेच — विषयांचे page meeting च्या माहितीसह उघडते
export function useOpenSubjects() {
  const navigate = useNavigate();
  return ({ _id, meetingNumber, meetingType, meetingDate, meetingTime }) =>
    navigate(`/proceedingsmeeting/${_id}`, {
      state: { meetingNumber, meetingType, meetingDate, meetingTime },
    });
}
