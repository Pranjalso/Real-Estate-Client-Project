export function FloatingGradients() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="animate-float-slow absolute -left-24 top-20 h-96 w-96 rounded-full bg-gradient-to-br from-[#FF2D2D]/15 to-[#FFC7C7]/25 blur-3xl" />
      <div className="animate-float-slower absolute -right-24 top-1/3 h-[28rem] w-[28rem] rounded-full bg-gradient-to-tl from-[#0F766E]/15 to-[#FFE5E5]/30 blur-3xl" />
      <div className="animate-float-slow absolute bottom-10 left-1/3 h-80 w-80 rounded-full bg-gradient-to-tr from-[#FF2D2D]/12 to-[#0F766E]/12 blur-3xl" />
    </div>
  );
}
