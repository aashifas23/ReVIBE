export default function TeamPage() {
  const team = [
    {
      name: "Aashifa S",
      role: "Project Lead & Full Stack Developer",
      emoji: "👩‍💻",
    },
    {
      name: "Sri Viveka Bharathi",
      role: "AI & Machine Learning",
      emoji: "🤖",
    },
    {
      name: "Manisha M",
      role: "UI / UX Designer",
      emoji: "🎨",
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 py-20 px-6">
      {/* Header */}
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-6xl font-bold text-green-700 mb-6">
          Meet Our Team 👥
        </h1>

        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          ReVIBE is built by a passionate team committed to using
          Artificial Intelligence and sustainability to create a
          greener future.
        </p>
      </div>

      {/* Team Cards */}
      <div className="max-w-6xl mx-auto mt-20 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {team.map((member, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl shadow-lg p-8 text-center hover:scale-105 transition duration-300"
          >
            <div className="text-7xl mb-5">
              {member.emoji}
            </div>

            <h2 className="text-2xl font-bold text-green-700">
              {member.name}
            </h2>

            <p className="mt-3 text-gray-600">
              {member.role}
            </p>
          </div>
        ))}
      </div>

      {/* Closing Section */}
      <div className="max-w-4xl mx-auto mt-20 bg-green-700 text-white rounded-3xl p-10 text-center shadow-xl">
        <h2 className="text-4xl font-bold mb-5">
          Together for a Sustainable Future 🌍
        </h2>

        <p className="text-lg">
          Our mission is to transform waste into opportunities
          and inspire innovation through AI-powered recycling.
        </p>
      </div>
    </div>
  );
}