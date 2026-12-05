export const DEFAULT_READER_PREFS = {
  fontFamily: 'serif',
  fontSizeIndex: 1,
  lineSpacing: 'relaxed',
  readingWidth: 'balanced',
  readingMode: 'dark',
  readerTheme: 'void',
  backgroundColor: 'default',
  textAlign: 'left',
  reducedMotion: false,
  showLoreLinks: true,
  sidebarSide: 'right',
};

export const FONT_FAMILY_OPTIONS = [
  { id: 'serif', label: 'Cinzel / Serif', className: 'font-serif' },
  { id: 'classic', label: 'Georgia Classic', className: 'font-[Georgia,serif]' },
  { id: 'sans', label: 'Inter Sans', className: 'font-sans' },
  { id: 'mono', label: 'Terminal Mono', className: 'font-mono' },
];

export const FONT_SIZE_STEPS = [
  { id: 'sm', label: '15px', textClass: 'text-sm md:text-base' },
  { id: 'normal', label: '17px', textClass: 'text-base md:text-lg' },
  { id: 'large', label: '19px', textClass: 'text-lg md:text-xl' },
  { id: 'huge', label: '21px', textClass: 'text-xl md:text-2xl' },
  { id: 'max', label: '24px', textClass: 'text-2xl md:text-[26px]' },
];

export const LINE_SPACING_OPTIONS = [
  { id: 'compact', label: 'Compact', className: 'leading-7' },
  { id: 'relaxed', label: 'Relaxed', className: 'leading-8 md:leading-9' },
  { id: 'airy', label: 'Airy', className: 'leading-10' },
];

export const READING_WIDTH_OPTIONS = [
  { id: 'narrow', label: 'Focused (65ch)', maxWidthClass: 'max-w-2xl' },
  { id: 'balanced', label: 'Balanced (78ch)', maxWidthClass: 'max-w-3xl' },
  { id: 'wide', label: 'Expansive', maxWidthClass: 'max-w-5xl' },
];

export const READER_THEMES = [
  {
    id: 'void',
    label: 'Void',
    mode: 'dark',
    articleClass: 'bg-void-900/55 border-gray-800/80 text-gray-200',
    swatchClass: 'bg-void-950 border-gray-700',
  },
  {
    id: 'obsidian',
    label: 'Obsidian',
    mode: 'dark',
    articleClass: 'bg-[#101218]/95 border-gold-500/25 text-slate-200',
    swatchClass: 'bg-[#101218] border-gold-500/40',
  },
  {
    id: 'parchment',
    label: 'Dusk',
    mode: 'dark',
    articleClass: 'bg-[#1a1612]/95 border-amber-800/45 text-amber-100/90',
    swatchClass: 'bg-[#1a1612] border-amber-600/50',
  },
  {
    id: 'ivory',
    label: 'Ivory Light',
    mode: 'light',
    articleClass: 'bg-[#faf6ee] border-amber-700/25 text-[#1f1b16]',
    swatchClass: 'bg-[#faf6ee] border-amber-700/40',
  },
];

export const READER_BG_COLORS = [
  { id: 'default', label: 'Theme Default', className: '' },
  { id: 'abyss', label: 'Abyssal Ink', className: '!bg-[#05070d] !text-slate-200 !border-slate-800' },
  { id: 'slate', label: 'Carbon Slate', className: '!bg-[#111622] !text-slate-100 !border-slate-700' },
  { id: 'sepia', label: 'Imperial Sepia', className: '!bg-[#211a13] !text-[#f4e8d4] !border-amber-800/45' },
  { id: 'cream', label: 'Warm Folio (Light)', className: '!bg-[#f4ecd8] !text-[#262019] !border-amber-900/20' },
];

export function normalizeReaderPrefs(raw = {}) {
  return {
    fontFamily: FONT_FAMILY_OPTIONS.some((f) => f.id === raw.fontFamily) ? raw.fontFamily : 'serif',
    fontSizeIndex:
      typeof raw.fontSizeIndex === 'number' && raw.fontSizeIndex >= 0 && raw.fontSizeIndex < FONT_SIZE_STEPS.length
        ? raw.fontSizeIndex
        : 1,
    lineSpacing: LINE_SPACING_OPTIONS.some((o) => o.id === raw.lineSpacing) ? raw.lineSpacing : 'relaxed',
    readingWidth: READING_WIDTH_OPTIONS.some((w) => w.id === raw.readingWidth) ? raw.readingWidth : 'balanced',
    readingMode: raw.readingMode === 'light' ? 'light' : 'dark',
    readerTheme: READER_THEMES.some((t) => t.id === raw.readerTheme) ? raw.readerTheme : 'void',
    backgroundColor: READER_BG_COLORS.some((b) => b.id === raw.backgroundColor) ? raw.backgroundColor : 'default',
    textAlign: raw.textAlign === 'justify' ? 'justify' : 'left',
    reducedMotion: typeof raw.reducedMotion === 'boolean' ? raw.reducedMotion : false,
    showLoreLinks: typeof raw.showLoreLinks === 'boolean' ? raw.showLoreLinks : true,
    sidebarSide: raw.sidebarSide === 'left' ? 'left' : 'right',
  };
}
