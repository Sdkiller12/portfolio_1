"use client";

import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { events } from "@/lib/analytics-config";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  isDark: boolean;
  menuItems: Array<{ label: string; href: string; highlight?: boolean }>;
}

export default function MobileMenu({ isOpen, onClose, isDark, menuItems }: MobileMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      events.menuOpen();
    } else {
      document.body.style.overflow = "unset";
      events.menuClose();
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[90] animate-in fade-in duration-300"
        onClick={onClose}
      />

      {/* Menu Panel */}
      <div
        ref={menuRef}
        className="fixed top-0 left-0 bottom-0 w-[280px] md:w-[320px] z-[100] animate-in slide-in-from-left duration-300 shadow-2xl"
        style={{
          backgroundColor: isDark ? "hsl(0 0% 0%)" : "hsl(0 0% 98%)",
          borderRight: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`,
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b" style={{
          borderColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
        }}>
          <div
            className="text-2xl font-bold font-fira"
            style={{ color: "#00E5C0" }}
          >
            DS.
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg transition-colors hover:bg-[rgba(0,229,192,0.1)]"
            aria-label="Close menu"
          >
            <X className="w-6 h-6" style={{ color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)" }} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-6">
          <ul className="space-y-2">
            {menuItems.map((item, index) => (
              <li
                key={item.label}
                className="animate-in slide-in-from-left duration-300"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <a
                  href={item.href}
                  onClick={onClose}
                  className="block px-4 py-3 rounded-lg text-lg font-bold tracking-tight transition-all duration-200"
                  style={{
                    color: item.highlight ? "#00E5C0" : isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "rgba(0, 229, 192, 0.1)";
                    e.currentTarget.style.color = "#00E5C0";
                    e.currentTarget.style.paddingLeft = "20px";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                    e.currentTarget.style.color = item.highlight
                      ? "#00E5C0"
                      : (isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)");
                    e.currentTarget.style.paddingLeft = "16px";
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t" style={{
          borderColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
        }}>
          <p className="text-xs text-center" style={{ color: isDark ? "hsl(0 0% 60%)" : "hsl(0 0% 40%)" }}>
            © 2025 Dieudonne Soro
          </p>
        </div>
      </div>
    </>
  );
}
