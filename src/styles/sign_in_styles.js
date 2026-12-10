export const SIGNIN_PAGE =
  "min-h-screen min-h-[100dvh] grid grid-cols-[minmax(420px,1fr)_minmax(500px,.95fr)] bg-surface max-split:grid-cols-1";
export const SIGNIN_VISUAL =
  "relative min-h-screen min-h-[100dvh] overflow-hidden flex flex-col px-[clamp(36px,6vw,84px)] py-[38px] text-white bg-[linear-gradient(155deg,#343730_2%,#575b4b_52%,#8c765e_100%)] max-split:hidden";
export const BRAND =
  "flex items-center gap-2.5 font-heading font-extrabold text-[22px] tracking-[-1px]";
export const BRAND_MARK =
  "grid w-[33px] h-[33px] place-items-center text-white bg-accent rounded-[11px]";
export const VISUAL_MOSAIC =
  "relative flex-1 min-h-[340px] max-h-[610px] mt-[34px] mb-5 mx-auto w-[min(100%,510px)]";
export const MOSAIC_PHOTO =
  "absolute overflow-hidden border-[5px] border-white/85 shadow-[0_18px_50px_rgba(0,0,0,.22)] bg-center bg-cover animate-photo-arrive motion-reduce:animate-none";
export const MOSAIC_PHOTO_LABEL =
  "absolute bottom-3 left-[13px] font-heading font-semibold text-xs text-white [text-shadow:0_2px_6px_#000]";
export const MOSAIC_NOTE =
  "absolute z-[1] right-[1%] top-[3%] flex items-center gap-[9px] px-[15px] py-[13px] text-[#393a32] bg-[#f4e3bf] rounded-[15px] shadow-[0_9px_24px_rgba(0,0,0,.15)] font-heading font-bold text-[11px] leading-[1.35] rotate-[5deg]";
export const VISUAL_CAPTION = "mx-auto mt-auto mb-[15px] w-[min(100%,510px)]";
export const VISUAL_CAPTION_TITLE =
  "m-0 mb-[9px] font-heading font-extrabold text-[clamp(28px,2.8vw,36px)] leading-[1.12] tracking-[-1.4px]";
export const VISUAL_CAPTION_TEXT = "text-white/75 text-[15px]";
export const VISUAL_DOTS =
  "flex gap-[7px] mx-auto mt-[25px] w-[min(100%,510px)]";
export const VISUAL_DOT = "w-1.5 h-1.5 rounded-full bg-white/40";
export const VISUAL_DOT_ACTIVE = "w-[21px] h-1.5 rounded-[5px] bg-white";
export const SIGNIN_CONTENT =
  "min-h-screen min-h-[100dvh] flex flex-col px-[clamp(34px,6vw,88px)] pt-[35px] pb-[25px] bg-surface text-ink max-split:px-[25px] max-split:py-[22px] max-phone:px-[22px] max-phone:pt-[calc(18px+env(safe-area-inset-top))] max-phone:pb-[calc(18px+env(safe-area-inset-bottom))]";
export const SIGNIN_TOPBAR =
  "relative z-[2] flex items-center justify-end min-h-9 max-split:justify-between";
export const MOBILE_BRAND =
  "hidden max-split:flex items-center gap-2.5 font-heading font-extrabold text-[22px] tracking-[-1px]";
export const THEME_ACTIONS = "flex items-center gap-[7px]";
export const THEME_MODE_BUTTON =
  "grid w-[35px] h-[35px] place-items-center text-muted border border-line bg-transparent rounded-[10px] hover:text-ink hover:border-muted";
export const THEME_PICKER_WRAP = "relative";
export const THEME_PICKER =
  "flex items-center gap-2 px-3 py-[9px] text-muted border border-line bg-transparent rounded-[11px] text-xs font-semibold hover:text-ink hover:border-muted max-phone:px-2.5";
export const THEME_COLOR_DOT =
  "inline-block shrink-0 w-[11px] h-[11px] rounded-full";
export const THEME_MENU =
  "absolute z-[5] top-[calc(100%+7px)] right-0 min-w-[150px] p-1.5 border border-line bg-surface rounded-xl shadow-card";
export const THEME_MENU_ITEM =
  "flex items-center gap-[9px] w-full p-2 text-ink border-0 rounded-[7px] bg-transparent text-xs capitalize hover:bg-soft";
export const THEME_MENU_CHECK = "ml-auto text-accent-ink";
export const SIGNIN_CARD =
  "w-[min(100%,390px)] m-auto py-[54px] animate-content-arrive motion-reduce:animate-none max-split:py-12";
export const EYEBROW =
  "text-accent-ink font-heading font-bold text-[10px] tracking-[1.5px]";
export const SIGNIN_TITLE =
  "mt-[15px] mb-[11px] font-heading font-extrabold text-[clamp(34px,4vw,47px)] leading-[1.1] tracking-[-2px] max-phone:text-[39px]";
export const SIGNIN_INTRO =
  "m-0 mb-[34px] text-muted text-[15px] leading-[1.6]";
export const PROVIDER_ACTIONS = "grid gap-3";
export const PROVIDER_BUTTON =
  "flex items-center justify-center gap-3 w-full h-[51px] text-ink border border-line bg-surface rounded-xl text-sm font-semibold transition hover:enabled:-translate-y-px hover:enabled:border-[#b7b6b0] hover:enabled:bg-soft disabled:opacity-75 max-phone:text-[13px]";
export const GOOGLE_BUTTON_WRAP = "min-h-[51px] overflow-hidden rounded-xl";
export const GOOGLE_BUTTON_MOUNT =
  "w-full min-h-[51px] flex items-center [&>div]:!w-full";
export const GOOGLE_DISABLED = "bg-soft";
export const PROVIDER_SETUP =
  "flex items-center gap-[7px] mx-px -mt-1 text-muted text-[11px]";
export const SIGNIN_TERMS = "mt-[17px] text-center text-muted text-[11px]";
export const SIGNIN_ERROR =
  "mt-[15px] px-3 py-[11px] text-danger-ink bg-accent-soft rounded-[9px] text-xs";
export const FORM_ERROR =
  "m-0 px-3 py-[11px] text-danger-ink bg-accent-soft rounded-[9px] text-xs";
export const SIGNED_IN_AS = "text-muted text-xs";
export const USERNAME_FORM = "grid gap-2.5";
export const USERNAME_LABEL = "mb-0.5 text-xs font-bold";
export const USERNAME_INPUT_WRAP =
  "flex items-center h-[50px] border border-line bg-surface rounded-[11px] focus-within:border-accent focus-within:shadow-[0_0_0_3px_var(--accent-soft)]";
export const USERNAME_AT = "pl-3.5 text-muted text-sm";
export const USERNAME_INPUT =
  "w-full h-full pl-1.5 pr-3 text-base text-ink border-0 outline-none bg-transparent";
export const INPUT_HINT = "text-muted text-[11px]";
export const SUBMIT_BUTTON =
  "flex items-center justify-center gap-2 min-h-[49px] mt-[9px] text-[#111] border-0 bg-accent rounded-[11px] text-[13px] font-bold transition hover:enabled:brightness-95 disabled:opacity-60";
export const SIGNIN_FOOTER =
  "flex justify-between gap-[15px] text-muted text-[11px] max-phone:text-[10px]";
export const FOOTER_NOTE = "flex items-center gap-1.5";
export const FOOTER_HEART = "text-accent";
