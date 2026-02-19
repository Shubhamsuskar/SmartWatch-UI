"use client"

import { Watch } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-card/30">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
              <Watch className="h-4 w-4 text-primary" />
            </div>
            <span className="text-sm font-bold tracking-wider text-foreground">
              APEX
            </span>
          </div>

          <div className="flex items-center gap-8">
            {["Privacy", "Terms", "Support", "Contact"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          <p className="text-xs text-muted-foreground">
            {"\u00A9"} 2026 APEX Technologies. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
