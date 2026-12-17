import axiosInstance from "./axiosInstance";

const read = async (url) => (await axiosInstance.get(url)).data.data;

export const getMeetings = () => read("/corporatorHome/meetings");
export const getAgendaSizes = (meetingId) => read(`/corporatorHome/meetings/${meetingId}/agendaSizes`);
