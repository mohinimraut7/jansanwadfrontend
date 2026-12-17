import { getCurrentUser } from "./roles";

// Login झालेला user corporator (नगरसेवक) आहे का — फक्त role वरून
const CORPORATOR_ROLES = ["corporator", "ward councillor", "councillor", "नगरसेवक"];

export const isCorporator = (user) =>
  CORPORATOR_ROLES.includes(String(getCurrentUser(user)?.role || "").trim().toLowerCase());
