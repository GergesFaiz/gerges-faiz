import type { IconName } from "./icons";

/** Colours of the tools' own logos, light enough for the dark theme. Logos without one take the colour of the text. */
export const brand: Partial<Record<IconName, string>> = {
  react: "#61dafb",
  typescript: "#4a90d9",
  csharp: "#a878dd",
  dotnet: "#8f77ee",
  sqlserver: "#e0605f",
  git: "#f4623e",
  postman: "#ff7a47",
  docker: "#3fa2f2",
  flutter: "#54c5f8",
  dart: "#2fb6d9",
  android: "#3ddc84",
  postgresql: "#6f9fd8",
  sqlite: "#5aa9dd",
  firebase: "#ffa000",
  supabase: "#3ecf8e",
  githubactions: "#4b98ff",
  jira: "#4a8cff",
  jwt: "#e05fd0",
};
