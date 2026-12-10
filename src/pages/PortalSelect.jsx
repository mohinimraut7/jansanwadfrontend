import React from "react";
import { useNavigate } from "react-router-dom";
import bgBuilding from "../assets/vvcmcbuildingbg.jpeg";

/* Inline icons (no extra package needed) */
const LandmarkIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2 2 7v2h20V7L12 2zm0 2.3L18.6 7H5.4L12 4.3z" />
    <circle cx="12" cy="6.4" r="1" />
    <path d="M4 10h3v8H4zM10.5 10h3v8h-3zM17 10h3v8h-3zM2 19h20v3H2z" />
  </svg>
);

const UsersIcon = () => (
  <svg viewBox="0 0 48 40" aria-hidden="true">
    <circle cx="11" cy="12" r="5.5" fill="#F5A623" />
    <path d="M1 32c0-6.5 4.5-11 10-11s10 4.5 10 11z" fill="#F5A623" />
    <circle cx="37" cy="12" r="5.5" fill="#F5A623" />
    <path d="M27 32c0-6.5 4.5-11 10-11s10 4.5 10 11z" fill="#F5A623" />
    <circle cx="24" cy="9" r="7" fill="#F5A623" />
    <path d="M11 34c0-8 5.8-14 13-14s13 6 13 14z" fill="#13A3B4" />
  </svg>
);

const ChatUsersIcon = () => (
  <svg viewBox="0 0 64 60" aria-hidden="true">
    <path
      d="M10 3h44a7 7 0 0 1 7 7v26a7 7 0 0 1-7 7H26l-12 12v-12h-4a7 7 0 0 1-7-7V10a7 7 0 0 1 7-7z"
      fill="none" stroke="#F5A623" strokeWidth="4" strokeLinejoin="round"
    />
    <g fill="#13A3B4">
      <circle cx="32" cy="15" r="4.2" />
      <path d="M24 31c0-5 3.6-8.5 8-8.5s8 3.5 8 8.5z" />
      <circle cx="21" cy="18" r="3.2" />
      <path d="M15 31c0-4 2.7-6.8 6-6.8 1.3 0 2.5.4 3.5 1.2-1.4 1.6-2.2 3.4-2.4 5.6z" />
      <circle cx="43" cy="18" r="3.2" />
      <path d="M49 31c0-4-2.7-6.8-6-6.8-1.3 0-2.5.4-3.5 1.2 1.4 1.6 2.2 3.4 2.4 5.6z" />
    </g>
  </svg>
);

const LoginIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
       strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
    <path d="M10 17l5-5-5-5" />
    <path d="M15 12H3" />
  </svg>
);

export default function PortalSelect() {
  const navigate = useNavigate();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Montserrat:wght@800;900&display=swap');

        .ps-root, .ps-root *, .ps-root *::before, .ps-root *::after {
          box-sizing: border-box; margin: 0; padding: 0;
        }

        .ps-root {
          --ps-teal: #13A3B4;
          --ps-teal-dark: #0B5F63;
          --ps-gold: #F5A623;
          --ps-gold-light: #FFF6E3;
          --ps-teal-light: #DDF4F6;
          --ps-text: #1B1B1B;

          min-height: 100vh; width: 100%;
          display: flex; align-items: center; justify-content: center;
          padding: 48px 20px;
          font-family: 'Poppins', sans-serif;
          background: linear-gradient(180deg, #F5F8FC 0%, #EEF3F9 55%, #E9EFF7 100%);
          overflow-x: hidden;
          position: relative; isolation: isolate;
        }

        /* ── Background image layer ── */
        .ps-root::before {
          content: ''; position: fixed; inset: 0; z-index: -2;
          background-image: var(--ps-bg-img);
          background-size: cover;
          background-position: center center;
          background-repeat: no-repeat;
          pointer-events: none;
        }

        /* ── Soft white / light sky-blue overlay ── */
        .ps-root::after {
          content: ''; position: fixed; inset: 0; z-index: -1;
          pointer-events: none;
          background:
            radial-gradient(ellipse 55% 60% at 50% 50%, rgba(255,255,255,0.80) 0%, rgba(255,255,255,0.45) 55%, rgba(255,255,255,0) 100%),
            linear-gradient(180deg, rgba(232,243,252,0.35) 0%, rgba(255,255,255,0.20) 45%, rgba(255,255,255,0.75) 100%),
            linear-gradient(90deg, rgba(240,247,253,0.55) 0%, rgba(255,255,255,0.45) 50%, rgba(240,247,253,0.18) 100%);
        }

        .ps-box {
          position: relative; z-index: 1;
          width: 100%; max-width: 960px;
          display: flex; flex-direction: column; align-items: center;
          animation: psFadeIn .5s ease both;
        }
        @keyframes psFadeIn {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ── Branding ── */
        .ps-org {
          display: flex; align-items: center; gap: 22px;
          font-size: 20px; font-weight: 600; color: var(--ps-gold);
          text-align: center;
        }
        .ps-org-line {
          width: 76px; height: 2px; border-radius: 2px;
          background: var(--ps-gold); flex-shrink: 0;
        }
        .ps-org-spacer { width: 76px; flex-shrink: 0; }

        .ps-brand {
          display: flex; align-items: center; justify-content: center;
          gap: 26px; margin-top: 6px;
        }
        .ps-brand-text {
          font-family: 'Montserrat', 'Poppins', sans-serif;
          font-size: 92px; font-weight: 900; line-height: 1.05;
          letter-spacing: -1px; white-space: nowrap;
        }
        .ps-brand-title {
          background: linear-gradient(90deg, #0A4F52 0%, #0E6E72 30%, #16B4C3 46%, #0E9AAA 100%);
          -webkit-background-clip: text; background-clip: text; color: transparent;
        }
        .ps-brand-icon { width: 88px; height: 82px; flex-shrink: 0; }
        .ps-brand-icon svg { width: 100%; height: 100%; display: block; }

        .ps-divider {
          width: 92px; height: 2px; border-radius: 2px;
          background: var(--ps-gold); margin: 20px auto 22px;
        }

        .ps-sub {
          font-size: 27px; font-weight: 500; color: var(--ps-text);
          text-align: center;
        }

        /* ── Cards ── */
        .ps-cards {
          margin-top: 44px; width: 100%;
          display: grid; grid-template-columns: repeat(2, minmax(0, 314px));
          justify-content: center; gap: 20px;
        }

        .ps-card {
          background: #FFFFFF;
          border-radius: 21px;
          border-top: 4px solid var(--ps-teal);
          box-shadow: 0 14px 34px rgba(31, 60, 90, 0.10), 0 2px 6px rgba(31, 60, 90, 0.05);
          padding: 14px 20px 32px;
          display: flex; flex-direction: column; align-items: center;
          text-align: center; cursor: pointer;
          transition: transform .25s ease, box-shadow .25s ease;
        }
        .ps-card.citizen { border-top-color: var(--ps-gold); }
        .ps-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 22px 44px rgba(31, 60, 90, 0.15), 0 4px 10px rgba(31, 60, 90, 0.06);
        }

        .ps-icon-wrap {
          width: 77px; height: 77px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          background: var(--ps-teal-light); color: var(--ps-teal);
        }
        .ps-card.citizen .ps-icon-wrap { background: var(--ps-gold-light); }
        .ps-icon-wrap svg { width: 43px; height: 43px; }
        .ps-card.citizen .ps-icon-wrap svg { width: 53px; height: 45px; }

        .ps-card-title {
          margin-top: 7px;
          font-size: 22px; font-weight: 700; color: var(--ps-teal-dark);
          line-height: 1.25;
        }
        .ps-card-sub {
          margin-top: 4px;
          font-size: 14px; font-weight: 500; color: var(--ps-text);
          line-height: 1.65; max-width: 210px;
          flex: 1;
        }

        .ps-card-btn {
          margin-top: 15px;
          width: 100%; max-width: 220px; height: 46px;
          border: none; border-radius: 28px;
          display: inline-flex; align-items: center; justify-content: center; gap: 15px;
          font-family: 'Poppins', sans-serif;
          font-size: 15px; font-weight: 700; color: #FFFFFF;
          cursor: pointer;
          transition: transform .2s ease, box-shadow .2s ease, filter .2s ease;
        }
        .ps-card-btn svg { width: 24px; height: 24px; }
        .ps-card.admin .ps-card-btn {
          background: linear-gradient(90deg, #12A7B5 0%, #0F8C98 55%, #0B5F63 100%);
          box-shadow: 0 6px 16px rgba(15, 140, 152, 0.28);
        }
        .ps-card.citizen .ps-card-btn {
          background: linear-gradient(90deg, #FFB01F 0%, #F5A000 100%);
          box-shadow: 0 6px 16px rgba(245, 160, 0, 0.28);
        }
        .ps-card-btn:hover { transform: translateY(-2px); filter: brightness(1.05); }
        .ps-card-btn:active { transform: translateY(0); filter: brightness(0.96); }

        /* ── Tablet ── */
        @media (max-width: 1024px) {
          .ps-brand-text { font-size: 72px; }
          .ps-brand-icon { width: 72px; height: 66px; }
          .ps-sub { font-size: 23px; }
          .ps-card-title { font-size: 20px; }
          .ps-card-sub { font-size: 13px; }
          .ps-card-btn { font-size: 14px; height: 42px; }
        }

        /* ── Mobile ── */
        @media (max-width: 760px) {
          .ps-root { padding: 32px 16px; }
          .ps-org { font-size: 15px; gap: 12px; }
          .ps-org-line { width: 36px; }
          .ps-org-spacer { display: none; }
          .ps-brand { gap: 12px; }
          .ps-brand-text { font-size: 46px; letter-spacing: -0.5px; }
          .ps-brand-icon { width: 48px; height: 44px; }
          .ps-divider { margin: 14px auto 16px; width: 70px; }
          .ps-sub { font-size: 18px; }
          .ps-cards { grid-template-columns: minmax(0, 294px); gap: 16px; margin-top: 30px; }
          .ps-card { border-radius: 17px; padding: 14px 14px 22px; }
          .ps-icon-wrap { width: 64px; height: 64px; }
          .ps-icon-wrap svg { width: 36px; height: 36px; }
          .ps-card.citizen .ps-icon-wrap svg { width: 45px; height: 38px; }
          .ps-card-title { font-size: 18px; }
          .ps-card-sub { font-size: 13px; }
          .ps-card-btn { font-size: 14px; height: 40px; max-width: none; gap: 10px; }
          .ps-card-btn svg { width: 20px; height: 20px; }
        }

        @media (max-width: 380px) {
          .ps-brand-text { font-size: 38px; }
          .ps-brand-icon { width: 40px; height: 37px; }
          .ps-org { font-size: 13px; }
        }
      `}</style>

      <div className="ps-root" style={{ "--ps-bg-img": `url(${bgBuilding})` }}>
        <div className="ps-box">

          {/* Branding */}
          <div className="ps-org">
            <span className="ps-org-line" />
            Vasai-Virar City Municipal Corporation
            <span className="ps-org-spacer" />
          </div>

          <div className="ps-brand">
            <div className="ps-brand-text">
              <span className="ps-brand-title">Jan Samvad</span>
            </div>
            <div className="ps-brand-icon"><ChatUsersIcon /></div>
          </div>

          <div className="ps-divider" />
          <div className="ps-sub">Please select a portal to log in.</div>

          {/* Cards */}
          <div className="ps-cards">
            <div className="ps-card admin" onClick={() => navigate("/admin-login")}>
              <div className="ps-icon-wrap"><LandmarkIcon /></div>
              <div className="ps-card-title">Official Login</div>
              <div className="ps-card-sub">
                For Municipal Corporation Officers, Employees, and Administrative Staff.
              </div>
              <button className="ps-card-btn"><LoginIcon /> Official Login</button>
            </div>

            <div className="ps-card citizen" onClick={() => navigate("/citizen-login")}>
              <div className="ps-icon-wrap"><UsersIcon /></div>
              <div className="ps-card-title">Citizen Login</div>
              <div className="ps-card-sub">
                For Citizens — To Book an Appointment with the Mayor.
              </div>
              <button className="ps-card-btn"><LoginIcon /> Citizen Login</button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

