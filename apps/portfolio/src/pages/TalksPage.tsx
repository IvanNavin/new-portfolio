import { useEffect, useRef, lazy, Suspense } from "react";
import { useTranslation } from "react-i18next";
import { motion, animate } from "framer-motion";
import { Link, useRouter } from "@/router/router";
import { BackButton } from "@/components/BackButton";
import { NavMenuItem, type NavMenuItemData } from "@/components/NavMenuItem";
import { Film, Pencil } from "@/components/svg";
const Galaxy = lazy(() => import("@/components/reactbits/Galaxy"));
import { buildTalks, type Talk } from "./talks/talks";
import type { PageProps } from "./types";

// Sized to the menu text (3vw) so the glyph reads as part of the line.
const ICON_CLASS = "mr-[1.2vw] size-[3vw]";
// Phone rows wrap, so the glyph is sized in em and nudged onto the first line.
const MOBILE_ICON_CLASS = "mt-[0.1em] size-[1.15em] shrink-0";

/** Film strip for a recorded talk, pencil for a written piece. */
const TalkIcon = ({ talk, className }: { talk: Talk; className: string }) =>
  talk.videoSrc ? (
    <Film aria-hidden="true" className={className} />
  ) : (
    <Pencil aria-hidden="true" className={className} />
  );

/**
 * Talks page (cube "bottom" face). A vertical menu of talks and articles over
 * the Galaxy background (reactbits). Opening one dives "into the depths": the
 * starfield warps to hyperspace and the menu flies past the camera while the
 * detail overlay emerges from the centre.
 */
export function TalksPage(_props: PageProps) {
  const { t } = useTranslation();
  const { path } = useRouter();

  // On a talk subroute (/talks/<slug>) we're diving in; on /talks we're at the
  // list. Keep the Galaxy mounted across both so the warp animation is visible.
  const onTalks = path.startsWith("/talks");
  const diving = path.startsWith("/talks/");

  // Live warp amount fed to the Galaxy shader (a ref → animating it never
  // rebuilds the WebGL program).
  const warpRef = useRef(0);
  useEffect(() => {
    const controls = animate(warpRef.current, diving ? 1 : 0, {
      duration: 1.4,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => {
        warpRef.current = v;
      },
    });
    return () => controls.stop();
  }, [diving]);

  const talks = buildTalks(t);
  const items: NavMenuItemData[] = talks.map((talk) => ({
    first: talk.navTitle,
    second: talk.navTitle,
    href: `/talks/${talk.slug}`,
    icon: <TalkIcon talk={talk} className={ICON_CLASS} />,
  }));

  return (
    <div className="relative h-full w-full overflow-x-clip overflow-y-auto bg-black text-white">
      {/* Galaxy background (reactbits), pinned to the viewport while content
          scrolls. Mounted across the list and its talk subroutes so the warp
          dive stays visible during the transition. */}
      <div
        aria-hidden="true"
        className="pointer-events-none sticky top-0 left-0 -mb-[100dvh] h-[100dvh] w-full overflow-hidden"
      >
        {onTalks && (
          <Suspense fallback={null}>
            <Galaxy mouseRepulsion mouseInteraction warpRef={warpRef} />
          </Suspense>
        )}
      </div>

      {path === "/talks" && <BackButton text={t("ivan")} />}

      {/* The list + title fly forward past the camera as we dive in. */}
      <motion.main
        className="relative z-10 flex min-h-full w-full flex-col"
        animate={{ scale: diving ? 1.6 : 1, opacity: diving ? 0 : 1 }}
        transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
        style={{ transformOrigin: "center center" }}
      >
        <h1 className="font-russo px-[clamp(24px,8vw,114px)] pt-12 text-[clamp(28px,5vw,44px)] max-sm:pr-36">
          {t("talks.title")}
        </h1>

        {/* Phones: the single-line 3vw menu is unreadably small and can't
            wrap, so show plain rows at a fixed size instead. */}
        <nav className="flex flex-1 flex-col justify-center gap-1 px-[clamp(24px,8vw,114px)] py-8 sm:hidden">
          {talks.map((talk, index) => (
            <Link
              key={talk.slug}
              to={`/talks/${talk.slug}`}
              className="font-russo text-shadow flex items-start gap-3 py-3 text-[19px] leading-snug text-white opacity-0 shadow-black transition-colors duration-300 focus-visible:text-yellow-400 focus-visible:outline-none active:text-yellow-400"
              style={{
                animation: `slideText 0.5s forwards ${0.3 + index * 0.15}s`,
              }}
            >
              <TalkIcon talk={talk} className={MOBILE_ICON_CLASS} />
              <span>{talk.navTitle}</span>
            </Link>
          ))}
        </nav>

        <nav className="hidden flex-1 flex-col items-start justify-center gap-1 pl-[clamp(24px,8vw,114px)] sm:flex">
          {items.map((item, index) => (
            <NavMenuItem
              key={item.href}
              item={item}
              index={index}
              flipOnTouch={false}
              textClassName="text-[3vw]"
            />
          ))}
        </nav>
      </motion.main>
    </div>
  );
}
