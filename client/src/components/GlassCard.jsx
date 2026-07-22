function GlassCard({ children, className = "" }) {
  return (
    <div
      className={`bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl ${className}`}
    >
      {children}
    </div>
  );
}

export default GlassCard;