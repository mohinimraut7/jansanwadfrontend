



import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../redux/slices/authSlice";
// import { FiBell, FiHelpCircle, FiLogOut, FiSearch, FiChevronDown } from "react-icons/fi";
import { FiBell, FiHelpCircle, FiLogOut, FiSearch, FiChevronDown, FiHome } from "react-icons/fi";
import logo from "../../assets/vvcmclogo.jpg";
import { useSidebar } from "./SidebarContext";
import LanguageToggle from "../../i18n/LanguageToggle";

// ── Palette: White + Soft Teal + Subtle Gold ──
const WHITE         = "#FFFFFF";
const SEARCH_BG     = "#F1F7F8";
const SEARCH_BORDER = "#E5EEEE";
const TEAL          = "#087F8C";
const TEAL_TO       = "#0d4f5c";   // existing dark teal (matches sidebar)
const GOLD          = "#D8B66A";
const TEXT_DARK     = "#1a3a40";   // existing text colour
const MUTED         = "#8AA5AB";

function Avatar({ name }) {
  const initials = (name || "A")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <div className="nb-avatar" style={{
      width: 38, height: 38, borderRadius: "50%",
      background: TEAL,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 13.5, fontWeight: 700, color: WHITE,
      flexShrink: 0,
      fontFamily: "'Montserrat','Segoe UI',sans-serif",
      cursor: "pointer",
      border: `2px solid ${WHITE}`,
      userSelect: "none",
    }}>
      {initials}
    </div>
  );
}

const Navbar = () => {
  const { user }       = useSelector((state) => state.auth);
  const dispatch       = useDispatch();
  const navigate       = useNavigate();
  const { mode }       = useSidebar();
  const showBrand      = mode === "hidden";
  const [dropdown, setDropdown] = useState(false);
  const [peopleOnline, setPeopleOnline] = useState(16);
  const dropRef        = useRef(null);

  useEffect(() => {
    const iv = setInterval(() => setPeopleOnline(Math.floor(12 + Math.random() * 8)), 4000);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const handler = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setDropdown(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700&family=Noto+Sans+Devanagari:wght@600;700&display=swap');

        .nb-wrap {
          background: ${WHITE};
          height: 60px;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          padding: 0 24px;
          gap: 14px;
          border-bottom: 1px solid ${SEARCH_BORDER};
          box-shadow: 0 1px 4px rgba(8,127,140,0.05);
          font-family: 'Montserrat','Segoe UI',sans-serif;
          position: relative;
          z-index: 40;
        }

        .nb-search-box {
          display: flex;
          align-items: center;
          gap: 10px;
          height: 40px;
          box-sizing: border-box;
          background: ${SEARCH_BG};
          border: 1px solid ${SEARCH_BORDER};
          border-radius: 10px;
          padding: 0 14px;
          flex: 0 1 420px;
          min-width: 0;
          transition: border-color 200ms ease, box-shadow 200ms ease, background 200ms ease;
        }
        .nb-search-box:hover { border-color: #D5E4E6; }
        .nb-search-box:focus-within {
          background: ${WHITE};
          border-color: ${TEAL};
          box-shadow: 0 0 0 3px rgba(8,127,140,0.10);
        }
        .nb-search-input {
          border: none;
          background: transparent;
          outline: none;
          font-size: 13px;
          font-weight: 500;
          color: ${TEXT_DARK};
          font-family: 'Montserrat','Segoe UI',sans-serif;
          width: 100%;
          min-width: 0;
          height: 100%;
        }
        .nb-search-input::placeholder { color: ${MUTED}; font-weight: 500; }

        .nb-category-btn {
          display: flex; align-items: center; gap: 4px;
          background: transparent; border: none; cursor: pointer;
          color: ${TEAL}; font-size: 12.5px; font-weight: 600;
          font-family: 'Montserrat','Segoe UI',sans-serif;
          padding: 0; white-space: nowrap; flex-shrink: 0;
          transition: color 200ms ease;
        }
        .nb-category-btn:hover { color: ${GOLD}; }

        .nb-sep { width: 1px; height: 18px; background: ${SEARCH_BORDER}; flex-shrink: 0; }

        .nb-online {
          display: flex; align-items: center; gap: 6px;
          font-size: 13px; font-weight: 600;
          color: ${TEXT_DARK};
          white-space: nowrap;
          font-family: 'Montserrat','Segoe UI',sans-serif;
        }
        .nb-online-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: #66A962;
          box-shadow: 0 0 6px #66A96288;
          animation: nb-pulse 2s infinite;
          flex-shrink: 0;
        }
        @keyframes nb-pulse { 0%,100%{opacity:1} 50%{opacity:.4} }

        .nb-avatar-wrap {
          position: relative;
          display: flex; align-items: center;
          flex-shrink: 0;
        }
        .nb-avatar {
          box-shadow: 0 0 0 1px ${GOLD}, 0 2px 6px rgba(8,127,140,0.18);
          transition: box-shadow 200ms ease;
        }
        .nb-avatar:hover {
          box-shadow: 0 0 0 1px ${GOLD}, 0 4px 12px rgba(8,127,140,0.28);
        }

        .nb-dropdown {
          position: absolute; top: calc(100% + 10px); right: 0;
          background: ${WHITE};
          border: 1px solid ${SEARCH_BORDER};
          border-radius: 12px;
          box-shadow: 0 8px 24px rgba(8,127,140,0.10);
          min-width: 210px;
          z-index: 100;
          overflow: hidden;
          animation: nb-drop 200ms ease;
        }
        @keyframes nb-drop { from{opacity:0;transform:translateY(-6px)} to{opacity:1;transform:none} }

        .nb-dropdown-user {
          padding: 14px 16px 12px;
          border-bottom: 1px solid ${SEARCH_BORDER};
          border-top: 2px solid ${GOLD};
          background: ${SEARCH_BG};
        }
        .nb-dropdown-item {
          display: flex; align-items: center; gap: 10px;
          padding: 10px 16px;
          font-size: 13px; font-weight: 500;
          color: ${TEXT_DARK};
          cursor: pointer;
          transition: background 200ms ease, color 200ms ease;
          font-family: 'Montserrat','Segoe UI',sans-serif;
        }
        .nb-dropdown-item:hover { background: ${SEARCH_BG}; color: ${TEAL}; }
        .nb-dropdown-item.danger { color: #d9534f; }
        .nb-dropdown-item.danger:hover { background: #fdf0f0; color: #d9534f; }

        
                .nb-home-btn {
          display: flex; align-items: center; gap: 6px;
          height: 36px; padding: 0 14px; box-sizing: border-box;
          background: ${SEARCH_BG}; border: 1px solid ${SEARCH_BORDER};
          border-radius: 10px; cursor: pointer;
          color: ${TEAL}; font-size: 13px; font-weight: 600;
          font-family: 'Montserrat','Segoe UI',sans-serif;
          white-space: nowrap; flex-shrink: 0;
          transition: border-color 200ms ease, color 200ms ease, background 200ms ease;
        }
        .nb-home-btn:hover { background: ${WHITE}; border-color: ${TEAL}; color: ${TEAL_TO}; }

        .nb-brand-block {
          display: flex; align-items: center; gap: 10px;
          flex-shrink: 0;
          animation: nb-drop 200ms ease;
        }

        /* ── Responsive ── */
        @media (max-width: 1024px) {
          .nb-wrap { padding: 0 18px; gap: 12px; }
          .nb-search-box { flex-basis: 340px; }
        }
        @media (max-width: 767px) {
          /* room for the fixed "open sidebar" button at top-left */
          .nb-wrap { padding: 0 12px 0 52px; gap: 10px; }
          .nb-search-box { flex: 1 1 auto; padding: 0 10px; gap: 8px; }
          .nb-brand-block { display: none; }
        }
      `}</style>

      <div className="nb-wrap">

        {/* ── Brand — only when sidebar hidden ── */}
        {showBrand && (
          <div className="nb-brand-block" style={{ marginRight: 8 }}>
            {/* Bigger Logo */}
            <div style={{
              width: 44, height: 44, borderRadius: 10, flexShrink: 0,
              background: WHITE,
              overflow: "hidden", border: `1px solid ${GOLD}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 2px 6px rgba(8,127,140,0.10)",
            }}>
              <img src={logo} alt="जन संवाद" style={{ width:"100%", height:"100%", objectFit:"cover" }}
                onError={e => { e.target.style.display="none"; e.target.parentNode.innerHTML='<span style="font-size:22px">⚖️</span>'; }}/>
            </div>

            {/* Text block */}
            <div style={{ lineHeight: 1.25 }}>
              {/* वसई-विरार first — large bold */}
              <div style={{
                fontSize: 14, fontWeight: 700, color: TEAL,
                fontFamily: "'Noto Sans Devanagari','Montserrat',sans-serif",
                letterSpacing: 0.1, whiteSpace: "nowrap",
              }}>
                वसई-विरार शहर महानगरपालिका
              </div>
              {/* जन संवाद second — larger bold */}
              <div style={{
                fontSize: 19, fontWeight: 700, color: TEAL_TO,
                fontFamily: "'Noto Sans Devanagari','Montserrat',sans-serif",
                letterSpacing: 0.2, lineHeight: 1.15, whiteSpace: "nowrap",
              }}>
                जन संवाद
              </div>
              <div style={{ fontSize: 9, fontWeight: 600, color: MUTED, letterSpacing: 1.4, textTransform: "uppercase", marginTop: 1, whiteSpace: "nowrap" }}>
                ADMIN PANEL · VVCMC
              </div>
            </div>

            <div className="nb-sep" style={{ margin: "0 8px 0 14px", height: 32 }}/>
          </div>
        )}

        {/* ── Search Box ── */}
        <div className="nb-search-box">
          <FiSearch size={15} color={TEAL} style={{ flexShrink: 0 }}/>
          <div className="nb-sep"/>
          <button className="nb-category-btn">
            All Category <FiChevronDown size={12}/>
          </button>
          <div className="nb-sep"/>
          <input className="nb-search-input" placeholder="Search here…"/>
        </div>

        {/* Spacer */}
        <div style={{ flex: 1 }}/>

        {/* ── Online count ── */}
        {/* <div className="nb-online">
          <span className="nb-online-dot"/>
          {peopleOnline} Online
        </div> */}

        <div className="nb-sep"/>

              {/* ── Language toggle ── */}
                {/* ── Home button ── */}
        <button className="nb-home-btn" onClick={() => navigate("/")} title="Home">
          <FiHome size={14}/> Home
        </button>

        <div className="nb-sep"/>

              {/* ── Language toggle ── */}
        <LanguageToggle variant="light" single />

        <div className="nb-sep"/>

        {/* ── Avatar + Dropdown ── */}
        <div className="nb-avatar-wrap" ref={dropRef}>
          <div onClick={() => setDropdown(p => !p)}>
            <Avatar name={user?.fullName || user?.userName || "Admin User"}/>
          </div>

          {dropdown && (
            <div className="nb-dropdown">
              {/* User info */}
              <div className="nb-dropdown-user">
                <div style={{ fontSize:13, fontWeight:700, color:TEXT_DARK }}>
                  {user?.fullName || user?.userName || "Admin User"}
                </div>
                <div style={{ fontSize:11, color:MUTED, fontWeight:500, marginTop:2 }}>{user?.role || "Admin"}</div>
                {user?.departmentName && (
                  <div style={{ fontSize:11, color:MUTED, fontWeight:500, marginTop:1 }}>
                    Dept: <span style={{ color: TEAL, fontWeight:600 }}>{user.departmentName}</span>
                  </div>
                )}
              </div>

              {/* Bell */}
              <div className="nb-dropdown-item">
                <FiBell size={14} color={TEAL}/>
                Notifications
              </div>

              {/* Help */}
              <div className="nb-dropdown-item">
                <FiHelpCircle size={14} color={TEAL}/>
                Help
              </div>

              {/* Logout */}
              <div className="nb-dropdown-item danger" onClick={handleLogout}>
                <FiLogOut size={14}/>
                Logout
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Navbar;