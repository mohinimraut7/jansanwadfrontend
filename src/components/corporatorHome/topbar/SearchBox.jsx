import { useCallback, useState } from "react";
import { Search } from "lucide-react";
import SearchResults from "./SearchResults";
import { useDismiss } from "../../../hooks/useDismiss";
import { useText } from "../../../hooks/useText";

export default function SearchBox() {
  const { t } = useText();
  const [query, setQuery] = useState("");
  const clear = useCallback(() => setQuery(""), []);
  const ref = useDismiss(Boolean(query), clear);

  return (
    <div ref={ref} className="relative min-w-0 max-w-[26rem] flex-1">
      <label className="flex h-11 items-center gap-2 rounded-full bg-white px-3 lg:gap-3 lg:px-4 shadow-civic focus-within:ring-2 focus-within:ring-civic-teal">
        <Search className="h-5 w-5 shrink-0 text-civic-teal" aria-hidden="true" />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t("search")} aria-label={t("search")}
          className="w-full min-w-0 bg-transparent placeholder:text-slate-500 focus-visible:!outline-none" />
      </label>
      {query.trim() && <SearchResults query={query} onDone={clear} />}
    </div>
  );
}
