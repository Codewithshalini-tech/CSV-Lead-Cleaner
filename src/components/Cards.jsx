const features = [
  { title: "Remove Duplicates", description: "Automatically remove duplicate leads based on email." },
  { title: "Normalize Columns", description: "Fixes column inconsistencies for CRM-ready CSV." },
  { title: "Offline Processing", description: "All processing is done locally in your browser." },
];

export default function Cards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {features.map((f, i) => (
        <div
          key={i}
          className="bg-[var(--card)] text-[var(--card-foreground)] p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300"
        >
          <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
          <p className="description">{f.description}</p>
        </div>
      ))}
    </div>
  );
}
