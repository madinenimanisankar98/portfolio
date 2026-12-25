import { motion } from 'framer-motion';

// Shared wrapper: scroll-triggered fade-in inside a glass panel.
export default function Section({ id, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="glass rounded-3xl p-8 md:p-12"
      >
        <h2 className="font-display glow-text mb-8 text-3xl text-violet-300 md:text-4xl">{title}</h2>
        {children}
      </motion.div>
    </section>
  );
}
