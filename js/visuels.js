// Dessins SVG des cartes de projets. Ils sont décoratifs, donc masqués
// aux lecteurs d'écran avec aria-hidden.
const VISUELS = {
  // Un éditeur presque vide, pour un projet qui n'a pas encore de nom
  encours: `<svg viewBox="0 0 400 260" aria-hidden="true">
    <rect x="36" y="40" width="328" height="230" rx="8" fill="#222c3a"/>
    <g stroke-width="8" stroke-linecap="round"><path d="M62 78h70" stroke="#8fb8de"/><path d="M80 108h54" stroke="#e2bd84"/><path d="M154 108h78" stroke="#9cc9a8"/></g>
    <rect x="80" y="128" width="5" height="24" fill="#fff"/></svg>`,
  // Un éditeur de code à côté de la page obtenue
  planning: `<svg viewBox="0 0 400 260" aria-hidden="true">
    <rect x="36" y="44" width="210" height="172" rx="8" fill="#222c3a"/>
    <g stroke-width="8" stroke-linecap="round"><path d="M58 74h54M74 130h46M58 186h54" stroke="#8fb8de"/><path d="M74 102h38M132 130h60" stroke="#e2bd84"/><path d="M126 102h84M74 158h96" stroke="#9cc9a8"/></g>
    <rect x="206" y="84" width="158" height="140" rx="8" fill="#fff"/>
    <g fill="#222c3a"><rect x="222" y="104" width="92" height="12" rx="3"/><rect x="222" y="122" width="64" height="12" rx="3"/></g>
    <rect x="222" y="146" width="44" height="16" rx="4" fill="#2f659c"/>
    <g fill="#c9d8e6"><rect x="222" y="178" width="58" height="30" rx="4"/><rect x="290" y="178" width="58" height="30" rx="4"/></g></svg>`,
  // Un tableau de tâches
  taches: `<svg viewBox="0 0 400 260" aria-hidden="true">
    <rect x="36" y="40" width="328" height="230" rx="8" fill="#fff"/>
    <g fill="#222c3a"><rect x="56" y="60" width="54" height="9" rx="3"/><rect x="156" y="60" width="66" height="9" rx="3"/><rect x="256" y="60" width="46" height="9" rx="3"/></g>
    <g fill="#e6ecf2"><rect x="56" y="84" width="88" height="46" rx="5"/><rect x="56" y="138" width="88" height="46" rx="5"/><rect x="56" y="192" width="88" height="46" rx="5"/><rect x="156" y="84" width="88" height="46" rx="5"/><rect x="156" y="138" width="88" height="46" rx="5"/><rect x="256" y="84" width="88" height="46" rx="5"/></g>
    <g stroke-width="7" stroke-linecap="round"><path d="M68 100h40M68 154h52M68 208h34" stroke="#c98f3c"/><path d="M168 100h48M168 154h30" stroke="#2f659c"/><path d="M268 100h44" stroke="#4b8a5d"/></g></svg>`,
  // Une page dans un navigateur
  vitrine: `<svg viewBox="0 0 400 260" aria-hidden="true">
    <rect x="36" y="40" width="328" height="230" rx="8" fill="#fff"/><path d="M36 66V48a8 8 0 0 1 8-8h312a8 8 0 0 1 8 8v18z" fill="#222c3a"/>
    <rect x="52" y="48" width="150" height="10" rx="5" fill="#56657a"/>
    <rect x="56" y="86" width="288" height="86" rx="5" fill="#9cc9a8"/><g fill="#222c3a"><rect x="76" y="106" width="120" height="13" rx="3"/><rect x="76" y="126" width="84" height="13" rx="3"/></g>
    <g fill="#e6ecf2"><rect x="56" y="186" width="88" height="70" rx="5"/><rect x="156" y="186" width="88" height="70" rx="5"/><rect x="256" y="186" width="88" height="70" rx="5"/></g></svg>`,
  // Un tableau de bord
  graphique: `<svg viewBox="0 0 400 260" aria-hidden="true">
    <rect x="36" y="40" width="328" height="230" rx="8" fill="#222c3a"/>
    <path d="M58 90h284M58 140h284M58 190h284" stroke="#3b485a" stroke-width="2"/>
    <g fill="#8fb8de"><rect x="62" y="180" width="30" height="60"/><rect x="110" y="160" width="30" height="80"/><rect x="158" y="170" width="30" height="70"/><rect x="206" y="140" width="30" height="100"/><rect x="254" y="126" width="30" height="114"/><rect x="302" y="106" width="30" height="134"/></g>
    <path d="M77 142l48-22 48 10 48-34 48-12 48-20" fill="none" stroke="#e2bd84" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`
};
