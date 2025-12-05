"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { navigationMenuTriggerStyle } from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "motion/react";

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = React.useCallback(async () => {
    const newTheme = resolvedTheme === "light" ? "dark" : "light";

    // Determine the color of the new theme
    // Matching values from globals.css
    const newThemeColor =
      newTheme === "dark"
        ? "oklch(0.145 0 0)" // Dark theme background
        : "oklch(1 0 0)"; // Light theme background

    // Create the liquid drop element
    const drop = document.createElement("div");
    drop.style.position = "fixed";
    drop.style.left = "50%";
    drop.style.top = "-50px"; // Start above the screen
    drop.style.width = "40px";
    drop.style.height = "40px";
    drop.style.borderRadius = "50% 50% 50% 0"; // Teardrop shape initially
    drop.style.transform = "translateX(-50%) rotate(-45deg)";
    drop.style.backgroundColor = newThemeColor;
    drop.style.zIndex = "9999";
    drop.style.pointerEvents = "none";
    drop.style.boxShadow = "0 0 20px rgba(0,0,0,0.2)"; // Slight shadow for depth

    document.body.appendChild(drop);

    // Animation Phase 1: Fall to center
    const fallKeyframes: Keyframe[] = [
      { top: "-50px", transform: "translateX(-50%) rotate(-45deg) scale(1)" },
      { top: "50%", transform: "translateX(-50%) rotate(-45deg) scale(1)" },
    ];

    const fallOptions: KeyframeAnimationOptions = {
      duration: 500,
      easing: "cubic-bezier(0.55, 0.055, 0.675, 0.19)", // Gravity-like ease-in
      fill: "forwards",
    };

    const fallAnimation = drop.animate(fallKeyframes, fallOptions);

    await fallAnimation.finished;

    // Remove the drop element before starting the view transition
    drop.remove();

    // Create ripple effect
    const ripple = document.createElement("div");
    ripple.style.position = "fixed";
    ripple.style.left = "50%";
    ripple.style.top = "50%";
    ripple.style.width = "20px";
    ripple.style.height = "20px";
    ripple.style.borderRadius = "50%";
    ripple.style.transform = "translate(-50%, -50%)";
    // Using a border for the shockwave effect
    ripple.style.border = `4px solid ${newThemeColor}`;
    ripple.style.zIndex = "9998";
    ripple.style.pointerEvents = "none";

    document.body.appendChild(ripple);

    // Animate ripple
    const maxDim = Math.max(window.innerWidth, window.innerHeight);
    const rippleAnimation = ripple.animate(
      [
        { width: "20px", height: "20px", opacity: 0.8, borderWidth: "4px" },
        {
          width: `${maxDim * 1.5}px`,
          height: `${maxDim * 1.5}px`,
          opacity: 0,
          borderWidth: "0px",
        },
      ],
      {
        duration: 600,
        easing: "ease-out",
        fill: "forwards",
      }
    );

    // Cleanup ripple after animation
    rippleAnimation.finished.then(() => ripple.remove());

    // Check for View Transitions API support
    if (!document.startViewTransition) {
      setTheme(newTheme);
      return;
    }

    // Animation Phase 2: View Transition Expand
    const transition = document.startViewTransition(async () => {
      setTheme(newTheme);
      // Wait for next tick to ensure DOM update
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    try {
      await transition.ready;

      // Calculate max radius from center to cover the screen
      const maxRadius = Math.hypot(
        window.innerWidth / 2,
        window.innerHeight / 2
      );

      const clipPath = [
        `circle(0px at 50% 50%)`,
        `circle(${maxRadius}px at 50% 50%)`,
      ];

      // Animate the new view expanding from the center
      document.documentElement.animate(
        {
          clipPath: clipPath,
        },
        {
          duration: 500,
          easing: "ease-in-out",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    } catch (error) {
      console.error("View transition failed:", error);
    }
  }, [resolvedTheme, setTheme]);

  // Prevent hydration mismatch
  if (!mounted) {
    return (
      <Button variant="ghost" size="icon" disabled className="relative">
        <Sun className="h-[1.2rem] w-[1.2rem] text-muted-foreground" />
        <span className="sr-only">Basculer le thème</span>
      </Button>
    );
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      title="Basculer le thème"
      className={cn(
        navigationMenuTriggerStyle(),
        "relative overflow-hidden cursor-pointer h-9 w-9 px-0"
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={resolvedTheme}
          initial={{ y: -20, opacity: 0, rotate: -45 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 20, opacity: 0, rotate: 45 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
        >
          {resolvedTheme === "dark" ? (
            <Moon className="h-[1.2rem] w-[1.2rem]" />
          ) : (
            <Sun className="h-[1.2rem] w-[1.2rem]" />
          )}
        </motion.div>
      </AnimatePresence>
      <span className="sr-only">Basculer le thème</span>
    </Button>
  );
}
