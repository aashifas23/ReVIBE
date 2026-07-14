export default function HowItWorks() {
  const steps = [
    {
      title: "1. Upload Waste",
      description: "Upload an image of waste material.",
      icon: "📸",
    },
    {
      title: "2. AI Analysis",
      description: "AI identifies the object and waste category.",
      icon: "🤖",
    },
    {
      title: "3. Get Ideas",
      description: "Receive creative reuse and business ideas.",
      icon: "💡",
    },
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <h2 className="text-4xl font-bold text-center text-green-700 mb-12">
        How ReVIBE Works
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {steps.map((step, index) => (
          <div
            key={index}
            className="bg-green-50 p-8 rounded-3xl shadow-lg text-center"
          >
            <div className="text-6xl mb-4">{step.icon}</div>

            <h3 className="text-2xl font-bold text-green-700 mb-4">
              {step.title}
            </h3>

            <p className="text-gray-600">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}