const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, 'assets');
fs.mkdirSync(OUT_DIR, { recursive: true });

const SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', Helvetica, Arial, sans-serif";
const MONO = "'SF Mono', 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

const THEMES = {
  dark: {
    cardBgTop: '#101219',
    cardBgBot: '#090A0F',
    panelBg: '#12141E',
    panelBg2: '#0D0F17',
    border: 'rgba(255,255,255,0.09)',
    borderSubtle: 'rgba(255,255,255,0.06)',
    borderAccent: 'rgba(181,108,255,0.34)',
    dotColor: '#FFFFFF',
    dotOpacity: '0.07',
    textPrimary: '#F5F6FA',
    textSecondary: '#A1A7B8',
    textMuted: '#686F82',
    pillBg: 'rgba(255,255,255,0.045)',
    pillBorder: 'rgba(255,255,255,0.09)',
    pillText: '#D5D9E6',
    accentPillBg: 'rgba(149,84,243,0.14)',
    accentPillBorder: 'rgba(203,81,255,0.38)',
    accentPillText: '#E2B8FF',
    ctaBg: 'rgba(149,84,243,0.18)',
    ctaBorder: 'rgba(203,81,255,0.45)',
    ctaText: '#EFE0FF',
    glowOpacity1: '0.24',
    glowOpacity2: '0.16',
    green: '#22C55E',
    greenBg: 'rgba(34,197,94,0.12)',
    greenBorder: 'rgba(34,197,94,0.32)',
    greenText: '#86EFAC',
    titleGradStart: '#FFFFFF',
    titleGradEnd: '#C8CEDE',
    accentText: '#C58BFF',
    divider: 'rgba(255,255,255,0.08)',
    playerBg: '#090A10',
    subtitleOrig: 'rgba(255,255,255,0.16)',
    subtitleOrigText: '#8B92A6',
    subtitleTransText: '#F5F6FA',
  },
  light: {
    cardBgTop: '#FFFFFF',
    cardBgBot: '#F8F9FC',
    panelBg: '#F4F5FA',
    panelBg2: '#FFFFFF',
    border: '#E5E7F0',
    borderSubtle: '#ECEEF5',
    borderAccent: 'rgba(100,8,246,0.25)',
    dotColor: '#1E1B4B',
    dotOpacity: '0.06',
    textPrimary: '#0F111A',
    textSecondary: '#4B5266',
    textMuted: '#767E94',
    pillBg: '#F3F4F9',
    pillBorder: '#E2E5F0',
    pillText: '#2A2F42',
    accentPillBg: 'rgba(100,8,246,0.07)',
    accentPillBorder: 'rgba(100,8,246,0.24)',
    accentPillText: '#6408F6',
    ctaBg: 'rgba(100,8,246,0.08)',
    ctaBorder: 'rgba(100,8,246,0.32)',
    ctaText: '#5B0AE0',
    glowOpacity1: '0.11',
    glowOpacity2: '0.09',
    green: '#16A34A',
    greenBg: 'rgba(22,163,74,0.09)',
    greenBorder: 'rgba(22,163,74,0.28)',
    greenText: '#15803D',
    titleGradStart: '#0F111A',
    titleGradEnd: '#3A4158',
    accentText: '#7621F5',
    divider: '#E6E8F2',
    playerBg: '#12131C',
    subtitleOrig: 'rgba(255,255,255,0.16)',
    subtitleOrigText: '#9DA3B8',
    subtitleTransText: '#FFFFFF',
  },
};

function esc(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function approxTextWidth(text, fontSize, isMono = false) {
  const factor = isMono ? 0.62 : 0.59;
  return Math.ceil(text.length * fontSize * factor);
}

// ---------------------------------------------------------------------------
// 1. HERO SVG (880 x 272)
// ---------------------------------------------------------------------------
function buildHeroSvg(mode) {
  const t = THEMES[mode];
  // 18 waveform bars inside the right-hand studio card (aligned at x=572)
  const barHeights = [18, 34, 52, 28, 64, 46, 74, 38, 68, 56, 76, 42, 62, 30, 50, 36, 22, 16];
  const barCenterY = 128;
  const barStartX = 598;
  const barGap = 12.6;

  const barsSvg = barHeights
    .map((h, i) => {
      const x = Number((barStartX + i * barGap).toFixed(1));
      const y = Math.round(barCenterY - h / 2);
      const cls = `wb wb-${(i % 6) + 1}`;
      const delay = (i * 0.11).toFixed(2);
      return `<rect class="${cls}" x="${x}" y="${y}" width="5.6" height="${h}" rx="2.8" fill="url(#brandVert)" style="transform-origin:${(x + 2.8).toFixed(1)}px ${barCenterY}px;animation-delay:-${delay}s;" />`;
    })
    .join('\n      ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="272" viewBox="0 0 880 272" fill="none">
  <defs>
    <linearGradient id="bgGrad" x1="0" y1="0" x2="0" y2="272" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${t.cardBgTop}"/>
      <stop offset="100%" stop-color="${t.cardBgBot}"/>
    </linearGradient>
    <linearGradient id="topSheen" x1="120" y1="0" x2="760" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#6408F6" stop-opacity="0"/>
      <stop offset="35%" stop-color="#9554F3" stop-opacity="0.55"/>
      <stop offset="65%" stop-color="#CB51FF" stop-opacity="0.75"/>
      <stop offset="100%" stop-color="#CB51FF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="titleGrad" x1="0" y1="74" x2="0" y2="122" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${t.titleGradStart}"/>
      <stop offset="100%" stop-color="${t.titleGradEnd}"/>
    </linearGradient>
    <linearGradient id="brandGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#6408F6"/>
      <stop offset="100%" stop-color="#CB51FF"/>
    </linearGradient>
    <linearGradient id="brandVert" x1="0" y1="88" x2="0" y2="168" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#CB51FF"/>
      <stop offset="50%" stop-color="#9554F3"/>
      <stop offset="100%" stop-color="#6408F6"/>
    </linearGradient>
    <radialGradient id="glow1" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(720 40) rotate(135) scale(340 240)">
      <stop offset="0%" stop-color="#6408F6" stop-opacity="${t.glowOpacity1}"/>
      <stop offset="100%" stop-color="#6408F6" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(180 255) rotate(-20) scale(280 180)">
      <stop offset="0%" stop-color="#CB51FF" stop-opacity="${t.glowOpacity2}"/>
      <stop offset="100%" stop-color="#CB51FF" stop-opacity="0"/>
    </radialGradient>
    <pattern id="dotGrid" x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="${t.dotColor}" fill-opacity="${t.dotOpacity}"/>
    </pattern>
    <clipPath id="cardClip">
      <rect x="1" y="1" width="878" height="270" rx="16"/>
    </clipPath>
  </defs>

  <style>
    .sans { font-family: ${SANS}; }
    .mono { font-family: ${MONO}; }
    @keyframes pulseDot {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.45; transform: scale(0.82); }
    }
    @keyframes pulseRing {
      0% { opacity: 0.55; transform: scale(1); }
      100% { opacity: 0; transform: scale(2.2); }
    }
    @keyframes waveA {
      0%, 100% { transform: scaleY(0.45); opacity: 0.72; }
      50% { transform: scaleY(1.05); opacity: 1; }
    }
    @keyframes waveB {
      0%, 100% { transform: scaleY(0.95); opacity: 0.96; }
      50% { transform: scaleY(0.38); opacity: 0.65; }
    }
    @keyframes waveC {
      0%, 100% { transform: scaleY(0.62); opacity: 0.84; }
      40% { transform: scaleY(1.1); opacity: 1; }
      75% { transform: scaleY(0.42); opacity: 0.7; }
    }
    .dot-core { animation: pulseDot 2.4s ease-in-out infinite; transform-origin: 54px 44px; }
    .dot-ring { animation: pulseRing 2.4s cubic-bezier(0.22,1,0.36,1) infinite; transform-origin: 54px 44px; }
    .wb-1 { animation: waveA 1.7s ease-in-out infinite; }
    .wb-2 { animation: waveB 2.0s ease-in-out infinite; }
    .wb-3 { animation: waveC 1.55s ease-in-out infinite; }
    .wb-4 { animation: waveA 2.2s ease-in-out infinite; }
    .wb-5 { animation: waveB 1.65s ease-in-out infinite; }
    .wb-6 { animation: waveC 1.95s ease-in-out infinite; }
  </style>

  <g clip-path="url(#cardClip)">
    <rect x="1" y="1" width="878" height="270" rx="16" fill="url(#bgGrad)"/>
    <rect x="1" y="1" width="878" height="270" fill="url(#dotGrid)"/>
    <rect x="1" y="1" width="878" height="270" fill="url(#glow1)"/>
    <rect x="1" y="1" width="878" height="270" fill="url(#glow2)"/>
    <!-- Top specular highlight -->
    <rect x="120" y="1" width="640" height="1.5" fill="url(#topSheen)"/>

    <!-- Left narrative column -->
    <!-- Status Pill -->
    <rect x="40" y="32" width="236" height="24" rx="12" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="1"/>
    <circle class="dot-ring" cx="54" cy="44" r="3.5" fill="${t.green}"/>
    <circle class="dot-core" cx="54" cy="44" r="3.5" fill="${t.green}"/>
    <text x="66" y="48" class="mono" font-size="10.2" font-weight="500" letter-spacing="0.7" fill="${t.textSecondary}">BUILDING IN PUBLIC · AI AUDIO</text>

    <!-- Main Title -->
    <text x="40" y="108" class="sans" font-size="42" font-weight="700" letter-spacing="-1.2" fill="url(#titleGrad)">lizhibo</text>
    <text x="184" y="106" class="mono" font-size="15" font-weight="500" fill="${t.textMuted}">@asasas234</text>

    <!-- Role subtitle -->
    <text x="40" y="140" class="sans" font-size="16.5" font-weight="600" letter-spacing="-0.2" fill="${t.accentText}">Indie Builder · Full-Stack &amp; AI Audio Engineer</text>

    <!-- Bio copy -->
    <text x="40" y="168" class="sans" font-size="13.6" font-weight="400" fill="${t.textSecondary}">Crafting real-time AI media tools, browser extensions, and resilient systems.</text>

    <!-- Divider line -->
    <line x1="40" y1="196" x2="528" y2="196" stroke="${t.divider}" stroke-width="1"/>

    <!-- Minimal KPI row -->
    <g transform="translate(40, 214)">
      <text x="0" y="14" class="sans" font-size="18" font-weight="700" letter-spacing="-0.4" fill="${t.textPrimary}">3,980+</text>
      <text x="0" y="31" class="mono" font-size="10.5" fill="${t.textMuted}">COMMITS / YEAR</text>

      <line x1="130" y1="2" x2="130" y2="32" stroke="${t.divider}" stroke-width="1"/>

      <text x="154" y="14" class="sans" font-size="18" font-weight="700" letter-spacing="-0.4" fill="${t.textPrimary}">74</text>
      <text x="154" y="31" class="mono" font-size="10.5" fill="${t.textMuted}">DUBBING LANGUAGES</text>

      <line x1="316" y1="2" x2="316" y2="32" stroke="${t.divider}" stroke-width="1"/>

      <text x="340" y="14" class="sans" font-size="18" font-weight="700" letter-spacing="-0.4" fill="${t.textPrimary}">160+</text>
      <text x="340" y="31" class="mono" font-size="10.5" fill="${t.textMuted}">VIDEO PLATFORMS</text>
    </g>

    <!-- Right-hand AI Audio Engine Preview Panel (aligned x=572) -->
    <rect x="572" y="34" width="268" height="204" rx="14" fill="${t.panelBg}" stroke="${t.border}" stroke-width="1"/>
    <!-- Panel header -->
    <circle cx="590" cy="54" r="3.5" fill="${t.textMuted}" fill-opacity="0.45"/>
    <circle cx="602" cy="54" r="3.5" fill="${t.textMuted}" fill-opacity="0.45"/>
    <circle cx="614" cy="54" r="3.5" fill="${t.textMuted}" fill-opacity="0.45"/>
    <text x="824" y="57" text-anchor="end" class="mono" font-size="10" font-weight="600" letter-spacing="0.6" fill="${t.accentText}">NEURAL DUBBING</text>
    <line x1="573" y1="70" x2="839" y2="70" stroke="${t.borderSubtle}" stroke-width="1"/>

    <!-- Center waveform area -->
    <line x1="590" y1="128" x2="822" y2="128" stroke="${t.borderSubtle}" stroke-width="1" stroke-dasharray="2 4"/>
    <g>
      ${barsSvg}
    </g>

    <!-- Bottom bilingual subtitle preview bar -->
    <rect x="586" y="176" width="240" height="46" rx="9" fill="${t.playerBg}" stroke="${t.borderSubtle}" stroke-width="1"/>
    <text x="598" y="194" class="mono" font-size="9.2" fill="${t.subtitleOrigText}">SOURCE · AUTO-DETECT</text>
    <rect x="763" y="184" width="53" height="15" rx="7.5" fill="${t.greenBg}" stroke="${t.greenBorder}" stroke-width="0.8"/>
    <text x="789.5" y="194.5" text-anchor="middle" class="mono" font-size="8.5" font-weight="600" fill="${t.greenText}">SYNCED</text>
    <text x="598" y="212" class="sans" font-size="11.4" font-weight="600" fill="${t.subtitleTransText}">Every video, in your language.</text>
  </g>

  <!-- Outer border -->
  <rect x="1" y="1" width="878" height="270" rx="16" stroke="${t.border}" stroke-width="1"/>
</svg>`;
}

// ---------------------------------------------------------------------------
// 2. FEATURED PRODUCT: YOUTUBE DUBBING (880 x 214)
// ---------------------------------------------------------------------------
function buildProductSvg(mode) {
  const t = THEMES[mode];

  const chips = [
    '74 Languages',
    '160+ Video Sites',
    'Bilingual Subtitles',
    'AI Summary & Editor',
    'Chrome · Firefox · Safari',
  ];

  // Layout chips into 2 neat rows inside x=40..536
  const row1 = chips.slice(0, 3);
  const row2 = chips.slice(3);

  function renderChipRow(items, startX, y) {
    let cx = startX;
    return items
      .map((label) => {
        const w = approxTextWidth(label, 11.2, false) + 26;
        const svg = `<rect x="${cx}" y="${y}" width="${w}" height="25" rx="12.5" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="1"/>
      <text x="${cx + w / 2}" y="${y + 16.5}" text-anchor="middle" class="sans" font-size="11.2" font-weight="500" fill="${t.pillText}">${esc(label)}</text>`;
        cx += w + 8;
        return svg;
      })
      .join('\n      ');
  }

  const miniBars = [10, 18, 13, 20, 11, 16, 9];
  const miniBarsSvg = miniBars
    .map((h, i) => {
      const bx = 774 + i * 7;
      const by = Math.round(174 - h / 2);
      return `<rect class="mb mb-${(i % 3) + 1}" x="${bx}" y="${by}" width="3.5" height="${h}" rx="1.75" fill="url(#brandVert2)" style="transform-origin:${bx + 1.75}px 174px;animation-delay:-${(i * 0.14).toFixed(2)}s;"/>`;
    })
    .join('\n      ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="232" viewBox="0 0 880 232" fill="none">
  <defs>
    <linearGradient id="pBg" x1="0" y1="0" x2="0" y2="232" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${t.cardBgTop}"/>
      <stop offset="100%" stop-color="${t.cardBgBot}"/>
    </linearGradient>
    <linearGradient id="pBrand" x1="40" y1="30" x2="92" y2="82" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#6408F6"/>
      <stop offset="100%" stop-color="#CB51FF"/>
    </linearGradient>
    <linearGradient id="brandVert2" x1="0" y1="163" x2="0" y2="185" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#CB51FF"/>
      <stop offset="100%" stop-color="#6408F6"/>
    </linearGradient>
    <linearGradient id="pTopLine" x1="60" y1="0" x2="540" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#6408F6" stop-opacity="0"/>
      <stop offset="35%" stop-color="#9554F3" stop-opacity="0.7"/>
      <stop offset="70%" stop-color="#CB51FF" stop-opacity="0.6"/>
      <stop offset="100%" stop-color="#CB51FF" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="pGlow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(110 50) rotate(25) scale(340 190)">
      <stop offset="0%" stop-color="#6408F6" stop-opacity="${mode === 'dark' ? '0.20' : '0.09'}"/>
      <stop offset="100%" stop-color="#6408F6" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="playerGlow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(700 98) scale(130 70)">
      <stop offset="0%" stop-color="#9554F3" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#9554F3" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="pClip">
      <rect x="1" y="1" width="878" height="230" rx="16"/>
    </clipPath>
  </defs>

  <style>
    .sans { font-family: ${SANS}; }
    .mono { font-family: ${MONO}; }
    @keyframes mbAnim {
      0%, 100% { transform: scaleY(0.45); opacity: 0.75; }
      50% { transform: scaleY(1.08); opacity: 1; }
    }
    .mb-1 { animation: mbAnim 1.4s ease-in-out infinite; }
    .mb-2 { animation: mbAnim 1.75s ease-in-out infinite; }
    .mb-3 { animation: mbAnim 1.25s ease-in-out infinite; }
  </style>

  <g clip-path="url(#pClip)">
    <rect x="1" y="1" width="878" height="230" rx="16" fill="url(#pBg)"/>
    <rect x="1" y="1" width="878" height="230" fill="url(#pGlow)"/>
    <rect x="60" y="1" width="480" height="1.5" fill="url(#pTopLine)"/>

    <!-- App Icon (YouTube Dubbing rounded gradient square + play triangle) -->
    <rect x="40" y="30" width="52" height="52" rx="14" fill="url(#pBrand)"/>
    <rect x="40.75" y="30.75" width="50.5" height="50.5" rx="13.25" stroke="rgba(255,255,255,0.28)" stroke-width="1"/>
    <path d="M61 46.8C61 45.4 62.55 44.55 63.72 45.3L74.4 52.1C75.48 52.78 75.48 54.36 74.4 55.04L63.72 61.84C62.55 62.59 61 61.74 61 60.34V46.8Z" fill="#FFFFFF"/>

    <!-- Eyebrow + LIVE badge -->
    <text x="108" y="47" class="mono" font-size="10.5" font-weight="600" letter-spacing="1.1" fill="${t.accentText}">FEATURED PRODUCT</text>
    <rect x="242" y="35" width="46" height="17" rx="8.5" fill="${t.greenBg}" stroke="${t.greenBorder}" stroke-width="0.8"/>
    <circle cx="253" cy="43.5" r="2.6" fill="${t.green}"/>
    <text x="260" y="47" class="mono" font-size="9" font-weight="600" fill="${t.greenText}">LIVE</text>

    <!-- Product Name -->
    <text x="108" y="76" class="sans" font-size="24" font-weight="700" letter-spacing="-0.6" fill="${t.textPrimary}">YouTube Dubbing</text>

    <!-- Description (clean 2 lines, generous breathing room from right player) -->
    <text x="40" y="110" class="sans" font-size="13.8" font-weight="400" fill="${t.textSecondary}">Real-time AI video translation &amp; voice dubbing for YouTube,</text>
    <text x="40" y="130" class="sans" font-size="13.8" font-weight="400" fill="${t.textSecondary}">160+ video sites, arbitrary web players, and local files.</text>

    <!-- Feature chips -->
    <g>
      ${renderChipRow(row1, 40, 146)}
      ${renderChipRow(row2, 40, 179)}
    </g>

    <!-- CTA Pill top right -->
    <rect x="656" y="30" width="184" height="30" rx="15" fill="${t.ctaBg}" stroke="${t.ctaBorder}" stroke-width="1"/>
    <text x="748" y="49" text-anchor="middle" class="mono" font-size="11.5" font-weight="600" fill="${t.ctaText}">youtube-dubbing.com ↗</text>

    <!-- Right-hand mini player preview (aligned x=572) -->
    <rect x="572" y="82" width="268" height="120" rx="12" fill="${t.playerBg}" stroke="${t.border}" stroke-width="1"/>
    <rect x="572" y="82" width="268" height="120" rx="12" fill="url(#playerGlow)"/>

    <!-- Mini video stage content -->
    <rect x="586" y="94" width="66" height="17" rx="8.5" fill="rgba(34,197,94,0.16)" stroke="rgba(34,197,94,0.4)" stroke-width="0.8"/>
    <circle cx="596" cy="102.5" r="2.5" fill="#22C55E"/>
    <text x="603" y="106" class="mono" font-size="8.5" font-weight="600" fill="#86EFAC">DUB ON</text>
    <text x="826" y="106" text-anchor="end" class="mono" font-size="9" fill="#8E95AA">HD · 1.0x</text>

    <!-- Bilingual subtitle overlay inside player -->
    <rect x="596" y="120" width="220" height="36" rx="7" fill="rgba(10,11,18,0.78)" stroke="rgba(255,255,255,0.10)" stroke-width="0.8"/>
    <text x="706" y="135" text-anchor="middle" class="sans" font-size="10.5" font-weight="600" fill="#FFFFFF">Every video, in your language.</text>
    <text x="706" y="148.5" text-anchor="middle" class="mono" font-size="8.8" fill="#9CA3BA">Original + Translated Bilingual Cue</text>

    <!-- Progress track & live dubbing mini-waveform -->
    <rect x="586" y="172" width="176" height="4" rx="2" fill="rgba(255,255,255,0.14)"/>
    <rect x="586" y="172" width="112" height="4" rx="2" fill="url(#pBrand)"/>
    <circle cx="698" cy="174" r="4.5" fill="#FFFFFF"/>
    <g>
      ${miniBarsSvg}
    </g>
    <text x="586" y="191" class="mono" font-size="8.5" fill="#7D849B">01:15 / 04:20</text>
  </g>

  <rect x="1" y="1" width="878" height="230" rx="16" stroke="${t.borderAccent}" stroke-width="1"/>
</svg>`;
}

// ---------------------------------------------------------------------------
// 3. TECH STACK BENTO GRID (880 x 244)
// ---------------------------------------------------------------------------
function buildStackSvg(mode) {
  const t = THEMES[mode];

  const cards = [
    {
      num: '01',
      title: 'Frontend & Extensions',
      accent: '#A855F7',
      tags: ['TypeScript', 'Vue', 'React', 'WXT', 'Tailwind', 'Browser Ext'],
      x: 1,
      y: 34,
    },
    {
      num: '02',
      title: 'Backend & Systems',
      accent: '#6366F1',
      tags: ['Java', 'Spring Boot', 'Node.js', 'Rust', 'Tauri', 'Go'],
      x: 447,
      y: 34,
    },
    {
      num: '03',
      title: 'AI Audio & Media',
      accent: '#EC4899',
      tags: ['Python', 'Whisper / ASR', 'Neural TTS', 'FFmpeg', 'LLM Agents'],
      x: 1,
      y: 142,
    },
    {
      num: '04',
      title: 'Cloud & Observability',
      accent: '#10B981',
      tags: ['Cloudflare R2', 'Docker', 'MySQL', 'Grafana', 'Prometheus'],
      x: 447,
      y: 142,
    },
  ];

  const cardsSvg = cards
    .map((c) => {
      const cardW = 432;
      const cardH = 96;
      let tx = c.x + 20;
      const ty = c.y + 52;
      const tagsSvg = c.tags
        .map((tag) => {
          const w = approxTextWidth(tag, 10.8, false) + 18;
          const el = `<rect x="${tx}" y="${ty}" width="${w}" height="24" rx="7" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="1"/>
      <text x="${tx + w / 2}" y="${ty + 15.8}" text-anchor="middle" class="sans" font-size="10.8" font-weight="500" fill="${t.pillText}">${esc(tag)}</text>`;
          tx += w + 6.5;
          return el;
        })
        .join('\n      ');

      return `<g>
      <rect x="${c.x}" y="${c.y}" width="${cardW}" height="${cardH}" rx="14" fill="url(#sBg)" stroke="${t.border}" stroke-width="1"/>
      <rect x="${c.x + 20}" y="${c.y + 18}" width="24" height="20" rx="6" fill="${c.accent}" fill-opacity="${mode === 'dark' ? '0.16' : '0.11'}" stroke="${c.accent}" stroke-opacity="0.38" stroke-width="0.9"/>
      <text x="${c.x + 32}" y="${c.y + 31.5}" text-anchor="middle" class="mono" font-size="10" font-weight="700" fill="${c.accent}">${c.num}</text>
      <text x="${c.x + 54}" y="${c.y + 32.5}" class="sans" font-size="14" font-weight="600" letter-spacing="-0.2" fill="${t.textPrimary}">${esc(c.title)}</text>
      ${tagsSvg}
    </g>`;
    })
    .join('\n    ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="240" viewBox="0 0 880 240" fill="none">
  <defs>
    <linearGradient id="sBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.cardBgTop}"/>
      <stop offset="100%" stop-color="${t.cardBgBot}"/>
    </linearGradient>
  </defs>
  <style>
    .sans { font-family: ${SANS}; }
    .mono { font-family: ${MONO}; }
  </style>

  <!-- Section header -->
  <text x="4" y="16" class="mono" font-size="11" font-weight="600" letter-spacing="1.2" fill="${t.textMuted}">TECH STACK &amp; ENGINEERING FOCUS</text>
  <text x="876" y="16" text-anchor="end" class="mono" font-size="10.5" fill="${t.textMuted}">EXTENSION → AI PIPELINE → INFRA</text>

  ${cardsSvg}
</svg>`;
}

// ---------------------------------------------------------------------------
// 4. ACTIVITY SECTION HEADER (880 x 26)
// ---------------------------------------------------------------------------
function buildActivityHeaderSvg(mode) {
  const t = THEMES[mode];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="24" viewBox="0 0 880 24" fill="none">
  <style>
    .mono { font-family: ${MONO}; }
  </style>
  <text x="4" y="16" class="mono" font-size="11" font-weight="600" letter-spacing="1.2" fill="${t.textMuted}">CONTRIBUTION GRAPH · LIVE SNAKE</text>
  <text x="876" y="16" text-anchor="end" class="mono" font-size="10.5" fill="${t.textMuted}">AUTO-GENERATED DAILY</text>
</svg>`;
}

// ---------------------------------------------------------------------------
// 5. MINIMAL FOOTER (880 x 58)
// ---------------------------------------------------------------------------
function buildFooterSvg(mode) {
  const t = THEMES[mode];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="58" viewBox="0 0 880 58" fill="none">
  <style>
    .sans { font-family: ${SANS}; }
    .mono { font-family: ${MONO}; }
  </style>
  <line x1="1" y1="8" x2="879" y2="8" stroke="${t.divider}" stroke-width="1"/>
  <text x="4" y="36" class="sans" font-size="12.5" font-weight="500" fill="${t.textSecondary}">Shipping useful AI tools with obsessive attention to craft.</text>
  <text x="876" y="36" text-anchor="end" class="mono" font-size="11" fill="${t.textMuted}">lizhibo · youtube-dubbing.com</text>
</svg>`;
}

for (const mode of ['dark', 'light']) {
  fs.writeFileSync(path.join(OUT_DIR, `hero-${mode}.svg`), buildHeroSvg(mode));
  fs.writeFileSync(path.join(OUT_DIR, `product-youtube-dubbing-${mode}.svg`), buildProductSvg(mode));
  fs.writeFileSync(path.join(OUT_DIR, `stack-${mode}.svg`), buildStackSvg(mode));
  fs.writeFileSync(path.join(OUT_DIR, `activity-header-${mode}.svg`), buildActivityHeaderSvg(mode));
  fs.writeFileSync(path.join(OUT_DIR, `footer-${mode}.svg`), buildFooterSvg(mode));
}

console.log('Generated all dark & light SVG assets in', OUT_DIR);
