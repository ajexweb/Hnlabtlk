export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#F8FAF9]"
    >
      {/* Subtle architectural hairline grid */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(11,13,12,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,13,12,0.03) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      {/* Soft mint translucent drifting orbs (GPU transform only) */}
      <div
        className="ambient-orb-1 absolute -top-32 -left-24 h-[440px] w-[440px] rounded-full opacity-55 sm:h-[580px] sm:w-[580px]"
        style={{
          background:
            'radial-gradient(circle, rgba(134,239,172,0.45) 0%, rgba(220,252,231,0.22) 45%, transparent 72%)',
        }}
      />
      <div
        className="ambient-orb-2 absolute top-[28%] -right-28 h-[420px] w-[420px] rounded-full opacity-50 sm:h-[560px] sm:w-[560px]"
        style={{
          background:
            'radial-gradient(circle, rgba(74,222,128,0.24) 0%, rgba(220,252,231,0.26) 45%, transparent 72%)',
        }}
      />
      <div
        className="ambient-orb-3 absolute bottom-[-10%] left-[22%] h-[380px] w-[380px] rounded-full opacity-45 sm:h-[520px] sm:w-[520px]"
        style={{
          background:
            'radial-gradient(circle, rgba(134,239,172,0.34) 0%, rgba(248,250,249,0.08) 52%, transparent 72%)',
        }}
      />
    </div>
  );
}
