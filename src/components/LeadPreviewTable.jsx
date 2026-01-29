export default function LeadPreviewTable({ data }) {
  if (!data || !data.length) return null;

  return (
    <div className="border rounded-lg overflow-x-auto bg-[var(--card)] mt-4">
      <table className="min-w-full text-sm text-[var(--card-foreground)]">
        <thead className="bg-[var(--muted)] text-[var(--muted-foreground)]">
          <tr>
            <th className="p-2 text-left">Name</th>
            <th className="p-2 text-left">Email</th>
            <th className="p-2 text-left">Phone</th>
            <th className="p-2 text-left">Company</th>
          </tr>
        </thead>
        <tbody>
          {data.slice(0, 5).map((r, i) => (
            <tr key={i} className="border-t hover:bg-gray-100">
              <td className="p-2">{r.Name}</td>
              <td className="p-2">{r.Email}</td>
              <td className="p-2">{r.Phone}</td>
              <td className="p-2">{r.Company || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {data.length > 5 && (
        <p className="text-sm text-gray-500 p-2">
          Showing first 5 rows out of {data.length}
        </p>
      )}
    </div>
  );
}
