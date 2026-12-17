import SidebarBrand from "./SidebarBrand";
import SidebarNav from "./SidebarNav";
import SidebarUser from "./SidebarUser";

export default function Sidebar({ children }) {
  return (
    <aside className="flex h-full flex-col overflow-y-auto bg-gradient-to-b from-civic-deep via-civic-teal to-civic-deep px-4 py-6 text-white">
      <SidebarBrand />
      <SidebarNav />
      {children}
      <SidebarUser />
    </aside>
  );
}
