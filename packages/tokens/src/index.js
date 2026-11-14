export const themes = Object.freeze({
  orbit: { label: "Orbit / Tecnologia", accent: "#6554eb", glow: "#c4b5fd", surface: "#10111d" },
  atelier: { label: "Atelier / Editorial", accent: "#bb6844", glow: "#eecdb0", surface: "#191512" },
  civic: { label: "Civic / Trabalho", accent: "#176b65", glow: "#a1dace", surface: "#0d2628" },
  ritual: { label: "Ritual / Educação", accent: "#af497d", glow: "#ffc6dc", surface: "#231421" }
});
export const themeNames = Object.freeze(Object.keys(themes));
export function isTheme(value) { return Object.prototype.hasOwnProperty.call(themes, value); }

