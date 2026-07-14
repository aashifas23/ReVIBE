export default function AboutPage() {
  const features = [
    {
      icon: "🤖",
      title: "AI Detection",
      description:
        "Uses Artificial Intelligence to identify waste materials quickly and accurately.",
    },
    {
      icon: "♻️",
      title: "Smart Recycling",
      description:
        "Encourages sustainable reuse and recycling practices through technology.",
    },
    {
      icon: "💼",
      title: "Business Opportunities",
      description:
        "Transforms waste into innovative products and business ideas.",
    },
  ];

  const goals = [
    "♻️ Reduce Waste Pollution",
    "💡 Promote Creative Reuse",
    "💼 Enable Green Entrepreneurship",
    "🤖 Use AI for Smart Waste Management",
    "🌍 Inspire Sustainable Communities",
  ];

  const steps = [
    "📸 Upload an image of waste material",
    "🤖 AI identifies the waste type",
    "💡 Receive creative reuse ideas",
    "💼 Discover business opportunities",
    "🌱 Transform waste into value",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 py-20 px-6">

      {/* Hero Section */}
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-6xl font-bold text-green-700 mb-6">
          About ReVIBE ♻️
        </h1>

        <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
          ReVIBE is an AI-powered waste management platform that transforms
          waste into opportunities. By combining Artificial Intelligence and
          sustainability, ReVIBE helps users identify waste materials, discover
          creative reuse ideas, and explore innovative business possibilities.
        </p>
      </div>

      {/* Mission and Vision */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 mt-20">

        <div className="bg-white rounded-3xl shadow-lg p-10 hover:shadow-2xl transition">
          <div className="text-5xl mb-5">🎯</div>

          <h2 className="text-3xl font-bold text-green-700 mb-4">
            Our Mission
          </h2>

          <p className="text-gray-600 leading-8">
            To empower individuals, students, and MSMEs to convert waste into
            valuable resources through Artificial Intelligence and sustainable
            innovation.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-10 hover:shadow-2xl transition">
          <div className="text-5xl mb-5">🌍</div>

          <h2 className="text-3xl font-bold text-green-700 mb-4">
            Our Vision
          </h2>

          <p className="text-gray-600 leading-8">
            A future where waste is no longer discarded, but transformed into
            opportunities for creativity, entrepreneurship, and sustainability.
          </p>
        </div>

      </div>

      {/* Why ReVIBE */}
      <div className="max-w-6xl mx-auto mt-20">
        <h2 className="text-4xl font-bold text-center text-green-700 mb-12">
          Why ReVIBE?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-green-100 rounded-3xl p-10 text-center hover:scale-105 transition"
            >
              <div className="text-6xl mb-5">
                {feature.icon}
              </div>

              <h3 className="text-3xl font-bold text-green-700 mb-4">
                {feature.title}
              </h3>

              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Future Goals */}
      <div className="max-w-5xl mx-auto mt-20">
        <h2 className="text-4xl font-bold text-center text-green-700 mb-12">
          What ReVIBE Aims To Achieve
        </h2>

        <div className="bg-white rounded-3xl shadow-lg p-10">
          {goals.map((goal, index) => (
            <div
              key={index}
              className="border-b last:border-none py-5 text-xl text-gray-700"
            >
              {goal}
            </div>
          ))}
        </div>
      </div>

      {/* How It Works */}
      <div className="max-w-5xl mx-auto mt-20">
        <h2 className="text-4xl font-bold text-center text-green-700 mb-12">
          How ReVIBE Works
        </h2>

        <div className="bg-white rounded-3xl shadow-lg p-10">
          {steps.map((step, index) => (
            <div
              key={index}
              className="border-b last:border-none py-5 text-xl text-gray-700"
            >
              {step}
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-4xl mx-auto mt-24 text-center bg-green-700 text-white rounded-3xl p-12 shadow-xl">
        <h2 className="text-5xl font-bold mb-6">
          Ready to Transform Waste?
        </h2>

        <p className="text-xl mb-8">
          Upload your first waste item and discover its hidden value with AI.
        </p>

        <a
          href="/upload"
          className="bg-white text-green-700 px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition inline-block"
        >
          Start Creating 🚀
        </a>
      </div>

    </div>
  );
}