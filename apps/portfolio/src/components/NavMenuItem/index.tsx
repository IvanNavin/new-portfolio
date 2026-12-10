import { type CSSProperties, type ReactNode, useState } from "react";
import { Link } from "@/router/router";
import { clsxm, isTouchDevice } from "@/lib/utils";
import styles from "./nav-menu-item.module.css";

export type NavMenuItemData = {
  first: string;
  second: string;
  href: string;
  /** Optional glyph shown to the left of the text. */
  icon?: ReactNode;
};

type Props = {
  item: NavMenuItemData;
  index: number;
  className?: string;
  textClassName?: string;
  /** Whether items flip like a cube on touch devices. Off → static front
      text (used where `first === second`, so the flip would only flicker). */
  flipOnTouch?: boolean;
};

export const NavMenuItem = ({
  item: { first, second, href, icon },
  index,
  className,
  textClassName,
  flipOnTouch = true,
}: Props) => {
  const [hovered, setHovered] = useState(false);
  // Client-only SPA: window always exists, so detect touch at first render.
  const [isTouch] = useState(() => isTouchDevice());

  const baseTextClass = clsxm(
    "text-shadow font-russo text-[8vw] text-white shadow-black",
    "transition-colors duration-300 group-hover:text-yellow-400 group-focus-visible:text-yellow-400",
    textClassName,
  );

  // Spacer needs the longer string so the cube box never clips a face.
  const spacer = first.length >= second.length ? first : second;

  // Per-item delay so the four menu items flip in a wave on mobile, and slide
  // in on mount.
  const cubeStyle = {
    "--flip-delay": `${index * 0.4}s`,
    animation: `slideText 0.5s forwards ${index + 0.5}s`,
  } as CSSProperties;

  return (
    <Link
      to={href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={clsxm(
        "group relative flex self-start rounded-sm border-transparent bg-transparent p-0 text-left",
        "select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400",
        flipOnTouch && isTouch && "touch",
        className,
      )}
    >
      <span
        className="inline-flex items-center opacity-0 transition-[margin] duration-500 ease-in-out group-hover:ml-10 group-focus-visible:ml-10"
        style={cubeStyle}
      >
        {icon && (
          <span
            aria-hidden="true"
            className="shrink-0 text-white transition-colors duration-300 group-hover:text-yellow-400 group-focus-visible:text-yellow-400"
          >
            {icon}
          </span>
        )}
        {/* The front face sits 0.5em towards the camera, so perspective
            magnifies it about the scene's origin. With an icon, pin that origin
            to the left edge — otherwise long labels creep towards the icon. */}
        <span
          className={styles.cubeScene}
          style={icon ? { perspectiveOrigin: "left center" } : undefined}
        >
          <span className={styles.cube}>
            {/* spacer — invisible, dictates cube box size */}
            <span className={clsxm(baseTextClass, styles.spacer)}>
              {spacer}
            </span>

            {/* front face — desktop variant: hover swaps the text in place */}
            <span
              className={clsxm(
                baseTextClass,
                styles.face,
                styles.faceFront,
                styles.desktopOnly,
              )}
            >
              {hovered ? second : first}
            </span>

            {/* front face — touch variant: always shows the first text;
              the cube animation reveals the bottom face below */}
            <span
              className={clsxm(
                baseTextClass,
                styles.face,
                styles.faceFront,
                styles.touchOnly,
              )}
            >
              {first}
            </span>

            {/* bottom face — only used while the cube is rotating on touch */}
            <span
              className={clsxm(
                baseTextClass,
                styles.face,
                styles.faceBottom,
                styles.touchOnly,
              )}
            >
              {second}
            </span>
          </span>
        </span>
      </span>
    </Link>
  );
};
