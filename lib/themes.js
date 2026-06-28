'use strict';

// Two lanes, one mark. Palette + type lifted from kk-kb:
// content/people/kris-krug/site-export/brand-assets.md (terminal)
// content/people/kris-krug/.../solarpunk-hopecode-brand.md (cascadia)

const truecolor = (r, g, b) => (s) => `\x1b[38;2;${r};${g};${b}m${s}\x1b[39m`;
const bold = (s) => `\x1b[1m${s}\x1b[22m`;

// brand palette
const ink = truecolor(15, 15, 18);
const paper = truecolor(247, 245, 241);
const signal = truecolor(229, 70, 46);
const wildcard = truecolor(200, 255, 61);
const slate = truecolor(120, 122, 134);

// cascadia palette
const ochre = truecolor(200, 162, 75);
const teal = truecolor(63, 182, 168);
const rust = truecolor(181, 83, 46);
const fog = truecolor(168, 170, 160);

// KRÜG in ANSI Shadow. Umlaut = two floating dots, one over each stroke of the U
// (the U's verticals sit at columns 16-17 and 22-23).
const terminalBanner = [
  '                ▀▀    ▀▀',
  '██╗  ██╗██████╗ ██╗   ██╗ ██████╗',
  '██║ ██╔╝██╔══██╗██║   ██║██╔════╝',
  '█████╔╝ ██████╔╝██║   ██║██║  ███╗',
  '██╔═██╗ ██╔══██╗██║   ██║██║   ██║',
  '██║  ██╗██║  ██║╚██████╔╝╚██████╔╝',
  '╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝  ╚═════╝',
];

// the umlaut framing an aperture (photographer's lens) = the two-dot motif
const terminalLogo = [
  '   ¨   ',
  ' ▟███▙ ',
  '███████',
  '██ ◉ ██',
  '███████',
  ' ▜███▛ ',
  '   ●   ',
];

const cascadiaBanner = [
  '  ╲ ╲ ╲ ╲ ╲ ╲ ╲',
  ' ~~~  K R Ü G  ~~~',
  '  ╱ ╱ ╱ ╱ ╱ ╱ ╱',
];

const cascadiaLogo = [
  '  ╲ ╲ ╲  ',
  ' ~~~~~~~ ',
  '(( ◉◉◉ ))',
  ' ~~~~~~~ ',
  '  ╱ ╱ ╱  ',
  '  · spore',
  '   trails',
];

module.exports = {
  terminal: {
    name: 'terminal',
    banner: terminalBanner,
    bannerColor: signal,
    logo: terminalLogo,
    logoColor: signal,
    accentColor: wildcard,
    keyColor: (s) => signal(bold(s)),
    valueColor: paper,
    dimColor: slate,
    rule: '─',
    swatches: [
      ['ink', ink],
      ['paper', paper],
      ['signal', signal],
      ['wildcard', wildcard],
    ],
  },
  cascadia: {
    name: 'cascadia',
    banner: cascadiaBanner,
    bannerColor: teal,
    logo: cascadiaLogo,
    logoColor: teal,
    accentColor: ochre,
    keyColor: (s) => ochre(bold(s)),
    valueColor: paper,
    dimColor: fog,
    rule: '~',
    swatches: [
      ['ochre fog', ochre],
      ['paper', paper],
      ['rusted signal', rust],
      ['mycelial teal', teal],
    ],
  },
};
