// import web from "../../../assets/corporatorHome/bg_web_1920x1080.png";
// import tablet from "../../../assets/corporatorHome/bg_tablet_1365x1024.png";
// import mobile from "../../../assets/corporatorHome/bg_mobile_390x844.png";

// export default function PageBackground() {
//   return (
//     <picture aria-hidden="true">
//       <source media="(min-width:1360px) and (min-aspect-ratio:3/2)" srcSet={web} />
//       <source media="(min-width:768px)" srcSet={tablet} />
//       <img src={mobile} alt="" className="fixed inset-y-0 right-0 -z-10 h-full w-full object-cover
// object-bottom"        />
//     </picture>
//   );
// }



export default function PageBackground() {
  return (
    <div aria-hidden="true"
      className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,#FBFCFE_0%,#F2FCFD_45%,#E3FBFD_100%)]" />
  );
}
