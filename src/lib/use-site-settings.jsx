import { createContext, useContext } from "react";
import { DEFAULT_SETTINGS } from "@/lib/site-defaults";

const SiteSettingsContext = createContext(DEFAULT_SETTINGS);

export function SiteSettingsProvider({ value, children }) {
  return (
    <SiteSettingsContext.Provider value={{ ...DEFAULT_SETTINGS, ...(value || {}) }}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  return useContext(SiteSettingsContext);
}