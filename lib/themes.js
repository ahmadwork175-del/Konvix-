export const themes = [
  { id: "slate", name: "Slate", primary: "#2b2d42", secondary: "#8d99ae" },
  { id: "ocean", name: "Ocean", primary: "#1b4965", secondary: "#5fa8d3" },
  { id: "forest", name: "Forest", primary: "#2d6a4f", secondary: "#95d5b2" },
  { id: "sunset", name: "Sunset", primary: "#9d2c4e", secondary: "#e0a458" },
  { id: "violet", name: "Violet", primary: "#4a3f6b", secondary: "#9a8fbf" },
];

export const defaultThemeId = "slate";

export function getTheme(id) {
  return themes.find((t) => t.id === id) ?? themes[0];
}
