// import { useCallback, useState } from "react";
// import PageBackground from "./PageBackground";
// import Sidebar from "./Sidebar";
// import MobileDrawer from "./MobileDrawer";
// import MobileHeader from "./MobileHeader";
// import TopBar from "../topbar/TopBar";

import PageBackground from "./PageBackground";
import MobileHeader from "./MobileHeader";
import TopBar from "../topbar/TopBar";
import Sidebar from "../../common/Sidebar";
import { SidebarProvider } from "../../common/SidebarContext";

// data-no-translate: या page चे भाषांतर useText() करते, जुना DOM translator नाही
export default function HomeShell({ children }) {
  // const [menuOpen, setMenuOpen] = useState(false);
  // const closeMenu = useCallback(() => setMenuOpen(false), []);

  // return (
  //   <div data-no-translate className="ch-root relative isolate flex min-h-dvh font-civic text-base text-civic-ink">
  //     <PageBackground />
  //     <div className="sticky top-0 hidden h-dvh w-60 shrink-0 md:block lg:w-[18.75rem]">
  //       <Sidebar />
  //     </div>
  //     {menuOpen && <MobileDrawer onClose={closeMenu} />}
  //     <div className="flex min-w-0 flex-1 flex-col">
  //       <MobileHeader onMenu={() => setMenuOpen(true)} />
  //       <TopBar />
  //       <main className="flex-1 px-3.5 pb-24 pt-4 md:px-5 md:pb-16">{children}</main>
  //     </div>
  //   </div>
  // );

  return (
    <SidebarProvider>
      <div className="ch-root relative isolate flex min-h-dvh">
        <PageBackground />
        <div className="sticky top-0 z-50 h-screen shrink-0 [overflow-y:clip]">
          <Sidebar />
        </div>
        <div data-no-translate className="flex min-w-0 flex-1 flex-col font-civic text-base text-civic-ink">
          <MobileHeader />
          <TopBar />
          <main className="flex-1 px-3.5 pb-24 pt-4 md:px-5 md:pb-16">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );

}
