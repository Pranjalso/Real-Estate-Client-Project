export function FloatingGradients() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="animate-float-slow absolute -left-24 top-20 h-96 w-96 rounded-full bg-gradient-to-br from-[#F2994A]/30 to-[#FFC978]/25 blur-3xl" />
      <div className="animate-float-slower absolute -right-24 top-1/3 h-[28rem] w-[28rem] rounded-full bg-gradient-to-tl from-[#FFC978]/30 to-[#633F28]/15 blur-3xl" />
      <div className="animate-float-slow absolute bottom-10 left-1/3 h-80 w-80 rounded-full bg-gradient-to-tr from-[#F2994A]/25 to-[#4A3020]/15 blur-3xl" />
    </div>
  );
}
