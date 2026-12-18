import { getCurrentUser } from "./roles";

// Login झालेला user corporator (नगरसेवक) आहे का — फक्त role वरून
const CORPORATOR_ROLES = ["corporator", "ward councillor", "councillor", "नगरसेवक"];

export const isCorporator = (user) =>
  CORPORATOR_ROLES.includes(String(getCurrentUser(user)?.role || "").trim().toLowerCase());

// Meeting Department HO (उदा. @inw20) — सर्व सभा हाताळतो, त्यामुळे त्याला पण corporator सारखे Home Page दिसते
const MEETING_DEPARTMENTS = ["meeting department", "meeting department ho", "सभा विभाग", "सभा विभाग मु.का."];

export const isMeetingDepartment = (user) =>
  MEETING_DEPARTMENTS.includes(String(getCurrentUser(user)?.departmentName || "").trim().toLowerCase());

// Mayor / Deputy Mayor (महापौर / उपमहापौर) — role किंवा designation वरून.
// Mayor चा role "Mayor"; Deputy Mayor सहसा role "corporator" + designation "Deputy Mayor".
const MAYOR = ["mayor", "महापौर"];
const DEPUTY_MAYOR = ["deputy mayor", "dy mayor", "dymayor", "उपमहापौर", "उप महापौर"];
const norm = (v) => String(v || "").toLowerCase().replace(/[._\-]+/g, " ").replace(/\s+/g, " ").trim();
const hasPost = (user, list) => {
  const u = getCurrentUser(user);
  return [u?.role, u?.designation].map(norm).some((v) => list.includes(v));
};

export const isMayor = (user) => hasPost(user, MAYOR);
export const isDeputyMayor = (user) => hasPost(user, DEPUTY_MAYOR);
export const isMayorOrDeputy = (user) => isMayor(user) || isDeputyMayor(user);

// Dashboard ऐवजी Home Page (/corporatorhome) कोणाला दाखवायचे
export const usesCorporatorHome = (user) =>
  isCorporator(user) || isMeetingDepartment(user) || isMayorOrDeputy(user);

// फक्त नगरसेवक (Mayor / Deputy Mayor नाही) — उदा. Subject Activity Log यांना दाखवायचा नाही
export const isPlainCorporator = (user) => isCorporator(user) && !isMayorOrDeputy(user);

// Calendar / Home Page वर कोणत्या सभा दिसाव्यात
//   General Body only नगरसेवक → फक्त General Body
//   Standing Committee चा right असलेले → General Body + Standing Committee
//   Meeting Department / Mayor / Deputy Mayor → दोन्ही
export const visibleMeetingTypes = (user) => {
  const u = getCurrentUser(user);
  if (!u || isMeetingDepartment(u) || isMayorOrDeputy(u) || !isCorporator(u)) return ["general", "standing"];
  const types = [];
  if (u.isGeneralBodyMember !== false) types.push("general");
  if (u.isStandingCommitteeMember) types.push("standing");
  return types;
};
