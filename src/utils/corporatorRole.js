import { getCurrentUser } from "./roles";

// Login झालेला user corporator (नगरसेवक) आहे का — फक्त role वरून
const CORPORATOR_ROLES = ["corporator", "ward councillor", "councillor", "नगरसेवक"];

export const isCorporator = (user) =>
  CORPORATOR_ROLES.includes(String(getCurrentUser(user)?.role || "").trim().toLowerCase());

// Meeting Department HO (उदा. @inw20) — सर्व सभा हाताळतो, त्यामुळे त्याला पण corporator सारखे Home Page दिसते
const MEETING_DEPARTMENTS = ["meeting department", "meeting department ho", "सभा विभाग", "सभा विभाग मु.का."];

export const isMeetingDepartment = (user) =>
  MEETING_DEPARTMENTS.includes(String(getCurrentUser(user)?.departmentName || "").trim().toLowerCase());

// Dashboard ऐवजी Home Page (/corporatorhome) कोणाला दाखवायचे
export const usesCorporatorHome = (user) => isCorporator(user) || isMeetingDepartment(user);
