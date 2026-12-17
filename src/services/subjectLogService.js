import axiosInstance from "./axiosInstance";

export const getSubjectLogs = async (meetingId, subjectId) => {
  const url = `/subjectLogs/${meetingId}/${encodeURIComponent(subjectId)}`;
  return (await axiosInstance.get(url)).data.data;
};
