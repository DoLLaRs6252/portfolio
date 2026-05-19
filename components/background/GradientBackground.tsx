export function GradientBackground(): React.ReactElement {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      {/* Main dark red background */}
      <div
        className="
          absolute inset-0
          bg-[linear-gradient(135deg,#000000_5%,#220202_45%,#5c0505_100%)]
          opacity-100
          animate-gradient
        "
      />

      {/* Strong top-right red atmosphere */}
      <div
        className="
          absolute inset-0
          bg-[radial-gradient(circle_at_top_right,rgba(180,0,0,0.45),transparent_45%)]
        "
      />

      {/* Bottom-left dark red */}
      <div
        className="
          absolute inset-0
          bg-[radial-gradient(circle_at_bottom_left,rgba(120,0,0,0.28),transparent_40%)]
        "
      />

      {/* Soft center blending */}
      <div
        className="
          absolute inset-0
          bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.65)_100%)]
        "
      />

      {/* Subtle noise */}
      <div
        className="
          absolute inset-0
          opacity-[0.025]
          mix-blend-soft-light
          bg-[url('/noise.png')]
        "
      />
    </div>
  );
}