"use client"

import { Globe } from "lucide-react"
import { LANGUES_DISPONIBLES, Langue } from "@/lib/i18n/dictionaries"
import { useI18n } from "@/lib/i18n/I18nProvider"

interface LanguageSwitcherProps {
  compact?: boolean
  className?: string
  onChanged?: (langue: Langue) => void
}

export function LanguageSwitcher({
  compact = false,
  className = "",
  onChanged,
}: LanguageSwitcherProps) {
  const { langue, setLangue, t } = useI18n()

  function handleSelect(code: Langue) {
    setLangue(code)
    onChanged?.(code)
  }

  return (
    <div
      className={`inline-flex items-center gap-1 rounded-lg border border-border/80 bg-background/90 p-1 shadow-xs ${className}`}
      role="group"
      aria-label={t.commun.langue}
    >
      <Globe className="size-3.5 text-muted-foreground ml-1.5 mr-0.5 shrink-0" />
      {LANGUES_DISPONIBLES.map((item) => {
        const active = langue === item.code
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => handleSelect(item.code)}
            title={item.label}
            className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
              active
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            {compact ? item.court : item.label}
          </button>
        )
      })}
    </div>
  )
}
