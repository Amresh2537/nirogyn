export default function FourPillars() {
  return (
    <section className="bg-[#0d1f11] py-16 sm:py-20 lg:py-24 px-8 sm:px-12 lg:px-16" id="pillars">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        {/* Left */}
        <div>
          <h3 className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            The Five Pillars
          </h3>
        </div>
        {/* Right */}
        <div>
          <p className="text-white/75 text-base sm:text-lg leading-relaxed text-right">
            Five pillars. One mission — to make India the most health-informed nation on earth. EAT · SLEEP · MOVE · MIND · REPRODUCE. Science-backed content built specifically for how Indians live, eat, and think.
          </p>
        </div>
      </div>
    </section>
  );
}
