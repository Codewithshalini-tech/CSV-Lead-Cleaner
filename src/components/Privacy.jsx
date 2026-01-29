export default function Privacy() {
  const policies = [
    {
      title: "No Data Upload",
      description: "Your CSV files are never uploaded to any server. All processing happens locally in your browser."
    },
    {
      title: "No Tracking",
      description: "We do not track users, store files, or collect personal information."
    },
    {
      title: "Offline Friendly",
      description: "Once loaded, the app works even without an internet connection."
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="heading text-center mb-8">Privacy Policy</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {policies.map((policy, i) => (
          <div
            key={i}
            className="bg-[var(--card)] text-[var(--card-foreground)] rounded-xl shadow-lg p-6 flex flex-col justify-between hover:shadow-2xl transition duration-300"
          >
            <h2 className="text-xl font-semibold mb-2">{policy.title}</h2>
            <p className="description">{policy.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
