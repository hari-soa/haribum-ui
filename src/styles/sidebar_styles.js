export const SIDEBAR_BASE =
  "fixed z-20 inset-y-0 left-0 w-[252px] flex flex-col px-[15px] pt-[27px] pb-3.5 border-r border-line bg-surface max-tablet:z-[35] max-tablet:w-[min(290px,calc(100vw-55px))] max-tablet:pt-[calc(27px+env(safe-area-inset-top))] max-tablet:pb-[calc(14px+env(safe-area-inset-bottom))] max-tablet:transition-transform max-tablet:duration-200";
export const SIDEBAR_CLOSED = "max-tablet:-translate-x-[101%]";
export const SIDEBAR_OPEN =
  "max-tablet:translate-x-0 max-tablet:shadow-[12px_0_35px_rgba(0,0,0,.15)]";
export const SIDEBAR_BRAND =
  "flex items-center gap-2.5 px-2.5 pb-[29px] font-heading font-extrabold text-xl tracking-[-1px]";
export const SIDEBAR_BRAND_MARK =
  "grid w-[30px] h-[30px] place-items-center text-white bg-accent rounded-[10px]";
export const MOBILE_CLOSE =
  "hidden max-tablet:grid place-items-center ml-auto text-muted border-0 bg-transparent";
export const NEW_ALBUM_BUTTON =
  "flex items-center justify-center gap-[9px] h-[43px] text-[#111] border-0 bg-accent rounded-[10px] text-[13px] font-bold shadow-[0_5px_13px_color-mix(in_srgb,var(--accent)_23%,transparent)] hover:brightness-95";
export const SECTION_HEADING =
  "flex items-center justify-between mt-7 mx-[9px] mb-2.5 text-muted font-heading font-bold text-[9px] tracking-[1px]";
export const ALBUM_HEADING =
  "flex items-center justify-between mt-[26px] mx-[9px] mb-2.5 text-muted font-heading font-bold text-[9px] tracking-[1px]";
export const ADD_ALBUM_BUTTON =
  "grid w-[22px] h-[22px] place-items-center text-muted border-0 bg-transparent rounded-md hover:text-accent hover:bg-accent-soft";
export const NAV_LIST = "grid gap-[3px]";
export const NAV_ITEM_BASE =
  "flex items-center gap-[11px] h-[39px] px-[11px] border-0 bg-transparent rounded-lg text-left text-xs max-tablet:min-h-[44px]";
export const NAV_ITEM_IDLE = "text-muted hover:text-ink hover:bg-soft";
export const NAV_ITEM_ACTIVE = "text-ink bg-soft font-bold";
export const NAV_COUNT = "ml-auto text-muted text-[10px]";
export const NAV_BADGE =
  "grid min-w-5 h-5 place-items-center ml-auto text-white bg-accent rounded-[7px] text-[10px] font-bold";
export const ALBUM_LIST = "grid gap-[3px] overflow-auto";
export const ALBUM_ITEM_BASE =
  "flex items-center gap-2.5 min-h-[39px] px-2 py-1 border-0 bg-transparent rounded-lg text-left max-tablet:min-h-[44px]";
export const ALBUM_ITEM_IDLE = "text-muted hover:text-ink hover:bg-soft";
export const ALBUM_ITEM_ACTIVE = "text-ink bg-soft";
export const ALBUM_THUMB =
  "w-7 h-7 overflow-hidden grid shrink-0 place-items-center rounded-lg text-white font-heading font-bold text-[9px]";
export const ALBUM_THUMB_COLORS = [
  "bg-[#d99774]",
  "bg-[#8d8fb7]",
  "bg-[#7e9a80]",
  "bg-[#cfb17d]",
  "bg-[#a37c88]",
];
export const ALBUM_THUMB_IMAGE = "w-full h-full object-cover";
export const ALBUM_NAME =
  "overflow-hidden text-ellipsis whitespace-nowrap text-xs";
export const SIDEBAR_EMPTY =
  "mx-[9px] my-1 text-muted text-[11px] leading-normal";
export const SIDEBAR_BOTTOM = "mt-auto";
export const PROFILE_CARD =
  "flex items-center gap-[9px] px-[5px] pt-3 pb-0.5 border-t border-line";
export const PROFILE_AVATAR =
  "grid w-[33px] h-[33px] shrink-0 place-items-center object-cover rounded-full";
export const PROFILE_INITIAL =
  "text-white bg-[linear-gradient(135deg,#db986f,#a55f61)] font-heading font-bold text-xs";
export const PROFILE_DETAILS = "overflow-hidden grid gap-0.5 min-w-0";
export const PROFILE_NAME =
  "overflow-hidden text-ellipsis whitespace-nowrap text-[11px] font-bold";
export const PROFILE_HANDLE = "text-muted text-[10px]";
export const SIGN_OUT_BUTTON =
  "grid w-[29px] h-[29px] shrink-0 place-items-center ml-auto text-muted border-0 bg-transparent rounded-[7px] hover:text-ink hover:bg-soft";
export const MOBILE_SCRIM =
  "hidden max-tablet:block fixed z-30 inset-0 border-0 bg-black/35";
