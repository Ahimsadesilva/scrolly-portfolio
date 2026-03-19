export default function Projects() {
  const projects = [
    {
      title: "E-Commerce Reimagined",
      role: "Frontend Lead",
      desc: "A headless shopify store featuring immersive 3D product configurators built with Three.js.",
    },
    {
      title: "Fintech Dashboard",
      role: "UI/UX & Engineering",
      desc: "Real-time data visualization system with WebGL-accelerated interactive charts.",
    },
    {
      title: "Web3 NFT Platform",
      role: "Fullstack Developer",
      desc: "A generative art minting platform with robust smart contracts and a sleek React frontend.",
    },
  ];

  return (
    <section className="relative z-20 bg-[#121212] pt-16 pb-32 px-8">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-sm tracking-[0.2em] font-medium uppercase text-gray-500 mb-12">
          Selected Works
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <div
              key={i}
              className="group relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-10 overflow-hidden hover:bg-white/10 transition-all duration-700 ease-out hover:-translate-y-2 cursor-pointer shadow-2xl shadow-black/50"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative z-10">
                <h4 className="text-3xl font-semibold text-white mb-3">
                  {p.title}
                </h4>
                <p className="inline-block text-cyan-400 text-sm font-medium tracking-wide bg-cyan-400/10 px-3 py-1 rounded-full mb-6">
                  {p.role}
                </p>
                <p className="text-gray-400 leading-relaxed text-lg">
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
