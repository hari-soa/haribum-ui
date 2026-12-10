export const DASHBOARD_SHELL =
  "min-h-screen min-h-[100dvh] flex text-ink bg-page";
export const DASHBOARD_MAIN =
  "min-w-0 min-h-screen min-h-[100dvh] w-[calc(100%-252px)] ml-[252px] max-tablet:w-full max-tablet:ml-0";
export const DASHBOARD_CONTENT =
  "max-w-[1470px] mx-auto pt-10 px-[clamp(24px,4vw,58px)] pb-7 max-tablet:px-[18px] max-tablet:py-6 max-phone:px-3.5 max-phone:py-[21px]";
export const SECTION_ENTER = "animate-page-enter motion-reduce:animate-none";
export const DASHBOARD_ALERT =
  "flex items-center justify-between gap-4 mb-[18px] px-3.5 py-[11px] text-danger-ink bg-accent-soft border border-[color-mix(in_srgb,var(--accent)_17%,transparent)] rounded-[9px] text-xs";
export const ALERT_DISMISS =
  "grid place-items-center text-inherit border-0 bg-transparent";
export const DASHBOARD_LOADING =
  "grid place-content-center justify-items-center min-h-[56vh] gap-3.5 text-muted text-[13px]";
export const EYEBROW =
  "text-accent-ink font-heading font-bold text-[9px] tracking-[1.45px]";
export const PAGE_INTRO = "mb-8";
export const PAGE_TITLE =
  "mt-[9px] mb-[7px] font-heading font-extrabold text-[clamp(28px,3vw,38px)] leading-[1.2] tracking-[-1.6px]";
export const PAGE_TEXT = "m-0 text-muted text-[13px]";
export const WELCOME =
  "relative min-h-[174px] flex items-center overflow-hidden mb-[34px] px-[34px] py-7 border border-[color-mix(in_srgb,var(--accent)_14%,var(--line))] rounded-2xl bg-[linear-gradient(110deg,var(--accent-soft),color-mix(in_srgb,var(--surface)_80%,var(--accent-soft)))] max-tablet:min-h-[158px] max-tablet:p-[23px] max-phone:min-h-[150px] max-phone:mb-[25px] max-phone:p-[18px]";
export const WELCOME_TEXT = "relative z-[2]";
export const WELCOME_TITLE =
  "max-w-[520px] mt-[9px] mb-[7px] font-heading font-extrabold text-[clamp(26px,3vw,36px)] leading-[1.2] tracking-[-1.6px] max-phone:max-w-[250px] max-phone:text-2xl";
export const WELCOME_SUBTITLE =
  "m-0 text-muted text-[13px] max-phone:max-w-[215px] max-phone:text-[11px]";
export const WELCOME_ART =
  "absolute top-0 right-[3%] w-[310px] h-full overflow-hidden opacity-80 max-tablet:-right-[66px] max-tablet:opacity-40 max-phone:-right-[155px] max-phone:opacity-30";
export const WELCOME_SUN =
  "absolute top-[18px] right-[74px] w-[87px] h-[87px] rounded-full bg-[color-mix(in_srgb,var(--accent)_30%,#f5d09c)]";
export const WELCOME_HILL_BACK =
  "absolute -bottom-[82px] -right-[15px] w-[250px] h-[155px] rounded-[50%_50%_0_0] -rotate-[15deg] bg-[color-mix(in_srgb,var(--accent)_35%,#92a881)]";
export const WELCOME_HILL_FRONT =
  "absolute right-[95px] -bottom-[103px] w-[250px] h-[155px] rounded-[50%_50%_0_0] rotate-[17deg] bg-[color-mix(in_srgb,var(--accent)_15%,#758c75)]";
export const WELCOME_HEART =
  "absolute top-[33px] right-[103px] text-white text-xl -rotate-[15deg]";
export const HOME_TOOLBAR =
  "flex items-end justify-between gap-5 mb-5 max-tablet:flex-col max-tablet:items-start";
export const SECTION_TITLE =
  "flex items-center gap-[9px] m-0 mb-[5px] font-heading font-bold text-[17px] tracking-[-.4px]";
export const SECTION_COUNT =
  "inline-grid min-w-[21px] h-5 place-items-center text-muted bg-soft rounded-[7px] font-body font-semibold text-[10px]";
export const SECTION_SUBTITLE = "m-0 text-muted text-[11px]";
export const HOME_TOOLS =
  "flex items-center gap-[9px] max-tablet:w-full max-phone:gap-[7px]";
export const SEARCH_FIELD =
  "flex items-center gap-2 w-[195px] h-[37px] px-2.5 text-muted border border-line bg-surface rounded-[9px] focus-within:border-accent max-tablet:flex-1 max-tablet:w-auto max-phone:min-w-0";
export const SEARCH_INPUT =
  "w-full outline-none text-ink border-0 bg-transparent text-base tablet:text-[11px] placeholder:text-muted";
export const COMPACT_PHONE_BUTTON =
  "max-phone:!px-[9px] max-phone:!text-[10px]";
export const ALBUM_GRID =
  "grid grid-cols-3 gap-[17px] max-laptop:grid-cols-2 max-tablet:gap-3 max-phone:grid-cols-1 desktop:grid-cols-4";
export const ALBUM_CARD =
  "group min-w-0 p-0 text-ink border border-line bg-surface rounded-[13px] text-left overflow-hidden transition duration-[180ms] animate-card-enter motion-reduce:animate-none hover:-translate-y-[3px] hover:border-[color-mix(in_srgb,var(--accent)_40%,var(--line))] hover:shadow-card";
export const ALBUM_COVER_BASE =
  "relative h-[157px] overflow-hidden max-tablet:h-[140px] max-phone:h-[170px]";
export const ALBUM_COVER_COLORS = [
  "bg-[linear-gradient(135deg,#c99d78,#f1d8b8)]",
  "bg-[linear-gradient(135deg,#9e9dc0,#dfc7cf)]",
  "bg-[linear-gradient(135deg,#9eae89,#d6d5aa)]",
  "bg-[linear-gradient(135deg,#d5aa81,#eed4ac)]",
  "bg-[linear-gradient(135deg,#b27f89,#e5c4b8)]",
];
export const ALBUM_COVER_IMAGE =
  "w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]";
export const COVER_ART =
  "absolute inset-0 overflow-hidden grid place-items-center";
export const COVER_ART_INITIALS =
  "z-[1] grid w-[70px] h-[70px] place-items-center text-white border border-white/55 bg-white/15 rounded-[23px] backdrop-blur-[5px] font-heading font-bold text-[21px] tracking-[1px]";
export const COVER_ART_CIRCLES = [
  "absolute w-[170px] h-[170px] border border-white/25 rounded-full -top-[99px] -left-[44px]",
  "absolute w-[230px] h-[230px] border border-white/25 rounded-full -right-[91px] -bottom-[77px]",
  "absolute w-[220px] h-[220px] border border-white/25 rounded-full right-[9%] -top-[119px]",
];
export const COVER_KIND =
  "absolute top-[11px] left-[11px] px-[7px] py-[5px] text-white bg-[rgba(31,31,29,.3)] border border-white/25 rounded-[5px] backdrop-blur-[7px] font-heading font-bold text-[8px] tracking-[.8px]";
export const COVER_ARROW =
  "absolute right-2.5 bottom-2.5 grid w-7 h-7 place-items-center text-white border border-white/40 bg-[rgba(31,31,29,.25)] rounded-full backdrop-blur-[6px] opacity-0 -translate-x-[3px] transition duration-200 group-hover:opacity-100 group-hover:translate-x-0 [@media(hover:none)]:opacity-100 [@media(hover:none)]:translate-x-0";
export const ALBUM_CARD_INFO =
  "flex items-center justify-between gap-2 min-h-[68px] px-[13px] py-3";
export const ALBUM_CARD_TEXT = "min-w-0";
export const ALBUM_CARD_TITLE =
  "overflow-hidden max-w-full m-0 mb-[5px] text-ellipsis whitespace-nowrap font-heading font-bold text-xs";
export const ALBUM_CARD_MEMBERS =
  "flex items-center gap-[5px] text-muted text-[10px]";
export const ALBUM_CARD_COUNT =
  "text-ink text-[11px] font-bold whitespace-nowrap";
export const ALBUM_CARD_COUNT_LABEL = "text-muted text-[9px] font-normal";
export const CREATE_ALBUM_CARD =
  "min-h-[227px] flex flex-col items-center justify-center gap-[9px] text-ink border border-dashed border-[color-mix(in_srgb,var(--muted)_35%,transparent)] bg-[color-mix(in_srgb,var(--surface)_65%,transparent)] rounded-[13px] transition hover:border-accent hover:bg-accent-soft max-tablet:min-h-[210px] max-phone:min-h-[140px]";
export const CREATE_ALBUM_ICON =
  "grid w-[38px] h-[38px] place-items-center text-accent bg-accent-soft rounded-xl";
export const CREATE_ALBUM_TITLE = "font-heading font-bold text-[11px]";
export const CREATE_ALBUM_TEXT = "text-muted text-[10px]";
export const HOME_FOOTER =
  "flex justify-between mt-11 pt-[15px] border-t border-line text-muted text-[10px]";
export const FOOTER_NOTE = "flex items-center gap-1.5";
export const FOOTER_HEART = "text-accent";
export const FOOTER_SIGN_OUT =
  "flex items-center gap-1 text-muted border-0 bg-transparent text-[10px] hover:text-ink";
export const DETAIL_HEADING = "mb-[31px]";
export const BACK_BUTTON =
  "inline-flex items-center gap-1.5 mb-5 p-0 text-muted border-0 bg-transparent text-[11px] hover:text-ink";
export const DETAIL_TITLE_ROW =
  "flex flex-wrap items-center justify-between gap-x-4 gap-y-3 max-tablet:items-start max-phone:gap-2";
export const DETAIL_TITLE_GROUP =
  "flex flex-wrap items-center gap-[11px] max-phone:gap-[7px]";
export const DETAIL_TITLE =
  "m-0 font-heading font-extrabold text-[clamp(26px,3vw,35px)] leading-[1.2] tracking-[-1.5px] max-phone:text-[25px]";
export const DETAIL_BADGE =
  "px-2 py-[5px] text-accent bg-accent-soft rounded-md font-heading font-bold text-[8px] tracking-[.5px] uppercase";
export const DETAIL_ACTIONS =
  "relative flex items-center gap-2 max-phone:gap-1";
export const DETAIL_SECONDARY_PHONE =
  "max-phone:!w-[35px] max-phone:!min-h-[35px] max-phone:!p-0";
export const DETAIL_PRIMARY_PHONE =
  "max-phone:!w-9 max-phone:!min-h-[35px] max-phone:!p-0 max-phone:!gap-0 max-phone:overflow-hidden";
export const HIDE_ON_TABLET = "max-tablet:hidden";
export const HIDE_ON_PHONE = "max-phone:hidden";
export const ALBUM_META =
  "flex items-center gap-[17px] mt-[13px] text-muted text-[10px] max-phone:flex-wrap max-phone:gap-x-[13px] max-phone:gap-y-2";
export const ALBUM_META_ITEM = "flex items-center gap-1.5";
export const ALBUM_LIVE = "flex items-center gap-1.5 text-success-ink";
export const ALBUM_LIVE_DOT =
  "w-[5px] h-[5px] rounded-full bg-[#60b283] shadow-[0_0_0_3px_color-mix(in_srgb,#60b283_17%,transparent)]";
export const INVITATION_LIST = "grid gap-[11px] max-w-[780px]";
export const INVITATION_CARD =
  "flex items-center gap-[15px] p-[15px] border border-line bg-surface rounded-xl max-tablet:flex-wrap";
export const INVITATION_ART =
  "grid w-[46px] h-[46px] shrink-0 place-items-center text-accent bg-accent-soft rounded-[14px]";
export const INVITATION_INFO = "grid gap-[3px] min-w-0";
export const INVITATION_TITLE = "font-heading font-bold text-xs";
export const INVITATION_TEXT = "text-muted text-[10px]";
export const INVITATION_DATE = "text-muted text-[9px]";
export const INVITATION_ACTIONS =
  "flex items-center gap-2 ml-auto max-tablet:w-full max-tablet:justify-end max-tablet:ml-[61px]";
export const DECLINE_BUTTON =
  "min-h-[35px] px-2.5 text-muted border-0 bg-transparent rounded-lg text-[10px] hover:text-ink hover:bg-soft disabled:opacity-50 max-tablet:min-h-10";
export const ACCEPT_BUTTON =
  "inline-flex items-center gap-1.5 min-h-[35px] px-[11px] text-[#111] border-0 bg-accent rounded-lg text-[10px] font-bold disabled:opacity-50 max-tablet:min-h-10";
