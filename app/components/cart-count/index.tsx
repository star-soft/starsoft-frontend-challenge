import { AnimatePresence, motion } from "framer-motion";

export default function CartCount({ count }: { count: number }) {
  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <AnimatePresence mode="wait">
        <motion.span
          style={{ lineHeight: 0 }}
          key={count}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <strong>{count} </strong>
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
