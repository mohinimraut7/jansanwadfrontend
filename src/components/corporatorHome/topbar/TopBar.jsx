import CategoryMenu from "./CategoryMenu";
import SearchBox from "./SearchBox";
import NotificationBell from "./NotificationBell";
import HomeButton from "./HomeButton";
import LanguageButton from "./LanguageButton";
import UserAvatar from "./UserAvatar";

export default function TopBar() {
  return (
    <header className="sticky top-0 z-30 hidden h-20 items-center gap-3 bg-civic-mist/95 px-5 shadow-sm md:flex lg:gap-5">
      <CategoryMenu />
      <SearchBox />
      <div className="ml-auto flex items-center gap-3 lg:gap-5">
        <NotificationBell />
        <span className="h-8 w-px bg-civic-teal/40" />
        <HomeButton />
        <LanguageButton />
        <UserAvatar />
      </div>
    </header>
  );
}
