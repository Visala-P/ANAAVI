import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { Link } from "react-router-dom";
import { ChevronDown, X } from "lucide-react";
import { NAV_ITEMS } from "@/lib/constants";
import { Logo } from "@/components/shared/Logo";
import { buttonVariants } from "@/components/ui/Button";
import type { NavItem } from "@/types";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

interface MobileNavRowProps {
  item: NavItem;
  onClose: () => void;
}

// Extracted Row handler safely managing children toggle state arrays 
function MobileNavRow({ item, onClose }: MobileNavRowProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!item.children) {
    return (
      <NavLink
        to={item.path}
        end={item.path === "/"}
        onClick={onClose}
        className={({ isActive }) =>
          cn(
            "block rounded-xl px-4 py-3 text-base font-medium transition-colors",
            isActive
              ? "bg-surface-2 text-foreground"
              : "text-muted hover:bg-surface-2/60 hover:text-foreground"
          )
        }
      >
        {item.label}
      </NavLink>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between rounded-xl pr-2 text-muted hover:bg-surface-2/60 hover:text-foreground">
        <NavLink
          to={item.path}
          onClick={onClose}
          className={({ isActive }) =>
            cn(
              "flex-1 rounded-xl px-4 py-3 text-base font-medium transition-colors",
              isActive ? "text-foreground" : "text-inherit"
            )
          }
        >
          {item.label}
        </NavLink>
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          className="flex h-9 w-9 items-center justify-center rounded-full text-inherit transition-colors hover:bg-surface-2"
        >
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform duration-200",
              isExpanded && "rotate-180"
            )}
          />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden pl-4"
          >
            <div className="flex flex-col gap-0.5 border-l border-border py-1 pl-4 dark:border-[#232B4A]">
              {item.children.map((child) => (
                <NavLink
                  key={child.path}
                  to={child.path}
                  onClick={onClose}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-surface-2/60 hover:text-foreground"
                >
                  {child.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-background/60 backdrop-blur-sm lg:hidden"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col gap-8 border-l border-border bg-surface p-6 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground hover:bg-surface-2"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item, index) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * index + 0.1, duration: 0.35 }}
                >
                  {/* Swapped standard link to custom multi-layer row controller */}
                  <MobileNavRow item={item} onClose={onClose} />
                </motion.div>
              ))}
            </nav>

            <div className="mt-auto flex flex-col gap-3">
              <Link
                to="/connect"
                onClick={onClose}
                className={cn(buttonVariants({ size: "lg" }), "w-full")}
              >
                Connect
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
