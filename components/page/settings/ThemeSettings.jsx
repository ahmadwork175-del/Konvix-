"use client";

import { useTheme } from "@/components/shared/ThemeProvider";

export default function ThemeSettings() {
  const { themeId, setThemeId, themes } = useTheme();

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="text-lg font-semibold text-primary">Theme</h2>
        <p className="text-sm text-secondary">
          Choose a color theme for the dashboard.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {themes.map((theme) => {
          const active = theme.id === themeId;
          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => setThemeId(theme.id)}
              className={`flex flex-col gap-3 rounded-md border p-4 text-left transition-colors ${
                active ? "border-primary" : "border-secondary/40 hover:border-primary"
              }`}
            >
              <div className="flex gap-2">
                <span
                  className="h-8 w-8 rounded-md"
                  style={{ background: theme.primary }}
                />
                <span
                  className="h-8 w-8 rounded-md"
                  style={{ background: theme.secondary }}
                />
              </div>
              <span className="text-sm font-medium text-primary">
                {theme.name}
                {active ? " ✓" : ""}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
