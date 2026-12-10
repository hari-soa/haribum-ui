export const GALLERY_TOOLBAR =
  "flex items-end justify-between gap-4 mb-4 pb-[15px] border-b border-line max-phone:items-start";
export const GALLERY_TITLE =
  "flex items-center gap-[9px] m-0 mb-[5px] font-heading font-bold text-[17px] tracking-[-.4px] max-phone:text-[15px]";
export const GALLERY_COUNT =
  "inline-grid min-w-[21px] h-5 place-items-center text-muted bg-soft rounded-[7px] font-body font-semibold text-[10px]";
export const GALLERY_SUBTITLE =
  "m-0 text-muted text-[11px] max-phone:max-w-[190px] max-phone:text-[10px]";
export const UPLOAD_BUTTON =
  "relative inline-flex items-center justify-center gap-2 min-h-9 overflow-hidden px-3 text-[#111] bg-accent rounded-[9px] cursor-pointer text-[11px] font-bold hover:brightness-95 max-phone:min-h-[34px] max-phone:px-2 max-phone:gap-[5px] max-phone:text-[10px] max-phone:whitespace-nowrap";
export const UPLOAD_BUSY = "opacity-70";
export const UPLOAD_INPUT = "absolute inset-0 opacity-0 cursor-pointer";
export const LIVE_NOTICE =
  "flex items-center gap-2 my-3 text-muted text-[10px]";
export const LIVE_NOTICE_DOT =
  "w-1.5 h-1.5 rounded-full bg-[#e5a84c] animate-live-pulse motion-reduce:animate-none";
export const GALLERY_LOADING =
  "min-h-[200px] grid place-content-center justify-items-center gap-3.5 text-muted text-[11px]";
export const GALLERY_LOAD_ERROR =
  "min-h-[180px] grid content-center justify-items-center gap-[9px] text-muted text-[11px]";
export const MEDIA_GRID =
  "grid grid-cols-4 auto-rows-[165px] gap-[11px] max-laptop:grid-cols-3 max-tablet:auto-rows-[140px] max-phone:grid-cols-2 max-phone:auto-rows-[124px] max-phone:gap-[7px] desktop:grid-cols-5";
export const MEDIA_TILE =
  "group relative overflow-hidden p-0 border-0 bg-soft rounded-[10px]";
export const MEDIA_TILE_TALL = "row-span-2";
export const MEDIA_TILE_WIDE = "col-span-2 max-phone:col-span-1";
export const MEDIA_TILE_IMAGE =
  "w-full h-full object-cover transition-transform duration-[250ms] group-hover:scale-[1.04] motion-reduce:transition-none";
export const MEDIA_PLACEHOLDER =
  "grid w-full h-full place-items-center text-muted bg-[linear-gradient(135deg,var(--surface-soft),var(--accent-soft))]";
export const VIDEO_MARKER =
  "absolute top-[9px] right-[9px] grid w-[27px] h-[27px] place-items-center text-white bg-black/40 rounded-full backdrop-blur-[5px]";
export const MEDIA_CREDIT =
  "absolute left-2 bottom-2 px-1.5 py-1 text-white bg-black/35 rounded-[5px] text-[9px]";
export const ADD_MEDIA_TILE =
  "flex flex-col items-center justify-center gap-2 text-muted border border-dashed border-[color-mix(in_srgb,var(--muted)_40%,transparent)] bg-surface rounded-[10px] text-[10px] hover:text-accent hover:border-accent hover:bg-accent-soft max-phone:text-[9px]";
export const ADD_MEDIA_ICON =
  "grid w-8 h-8 place-items-center text-accent bg-accent-soft rounded-[10px]";
export const LIGHTBOX_SCRIM =
  "fixed z-50 inset-0 overflow-auto flex flex-col items-center justify-center gap-3 p-5 bg-black/90 max-tablet:pt-16 max-tablet:px-3 max-tablet:pb-[calc(20px+env(safe-area-inset-bottom))]";
export const LIGHTBOX_MEDIA =
  "block max-w-[min(92vw,1200px)] max-h-[74dvh] object-contain";
export const LIGHTBOX_CLOSE =
  "absolute top-[calc(22px+env(safe-area-inset-top))] right-[22px] grid w-10 h-10 place-items-center text-white border border-white/20 bg-white/10 rounded-full";
export const LIGHTBOX_DELETE =
  "inline-flex items-center gap-[7px] min-h-9 px-3.5 text-white border border-white/30 bg-[rgba(200,60,50,.75)] rounded-[9px] text-[11px] font-semibold disabled:opacity-60 max-tablet:min-h-11";
export const LIGHTBOX_CAPTION = "text-white text-[11px]";
