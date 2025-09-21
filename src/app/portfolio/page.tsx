export default function PortfolioPage() {
  const projects = [
    {
      title: "E-Commerce Platform",
      desc: "A robust online store with seamless checkout and scalable design.",
      icon: "🛒",
    },
    {
      title: "Portfolio Showcase",
      desc: "Creative personal branding platform with modern UI/UX aesthetics.",
      icon: "📸",
    },
    {
      title: "Business Dashboard",
      desc: "Data-driven dashboard enabling real-time insights and analytics.",
      icon: "📊",
    },
    {
      title: "Learning Hub",
      desc: "Interactive educational platform fostering dynamic engagement.",
      icon: "📚",
    },
  ];

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Portfolio</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="p-6 border rounded-lg shadow hover:shadow-xl transition duration-300 bg-white"
          >
            <h3 className="text-xl font-semibold mb-2">
              {project.icon} {project.title}
            </h3>
            <p className="text-gray-600">{project.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
