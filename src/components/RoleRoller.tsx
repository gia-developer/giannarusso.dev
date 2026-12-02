import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { EASE_SOFT, ROLE_INTERVAL_MS } from "../constants";

type RoleRollerProps = {
  roles: string[];
};

const ROW_HEIGHT = 38;

export const RoleRoller = ({ roles }: RoleRollerProps) => {
  const [index, setIndex] = useState(0);
  const longest = roles.reduce((a, b) => (b.length > a.length ? b : a), "");

  useEffect(() => {
    const timer = window.setInterval(() => setIndex((current) => current + 1), ROLE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, []);

  const role = roles[index % roles.length];

  return (
    <span
      className="relative inline-block overflow-hidden rounded-[10px] bg-neon-400 text-left align-middle font-semibold"
      style={{ height: ROW_HEIGHT }}
    >
      <span className="invisible block whitespace-nowrap px-3" style={{ lineHeight: `${ROW_HEIGHT}px` }}>
        {longest}
      </span>
      <AnimatePresence initial={false}>
        <motion.span
          key={role}
          className="absolute inset-0 whitespace-nowrap px-3 text-center"
          style={{ lineHeight: `${ROW_HEIGHT}px` }}
          initial={{ y: -ROW_HEIGHT }}
          animate={{ y: 0 }}
          exit={{ y: ROW_HEIGHT }}
          transition={{ duration: 0.5, ease: EASE_SOFT }}
        >
          {role}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};
