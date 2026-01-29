import { useRef, useState } from "react";

/* ================= HELPERS ================= */

// simple CSV parser
const parseCSV = (text) => {
  const lines = text.split("\n").filter(Boolean);
  const headers = lines[0].split(",").map(h => h.trim());

  return lines.slice(1).map(line => {
    const values = line.split(",");
    const obj = {};
    headers.forEach((h, i) => {
      obj[h] = (values[i] || "").trim();
    });
    return obj;
  });
};

const cleanLeads = (rows) => {
  const seenEmails = new Set();
  const cleaned = [];
  let duplicates = 0;
  let invalid = 0;

  rows.forEach(r => {
    const name = r.Name?.trim();
    const email = r.Email?.trim().toLowerCase();
    const phone = r.Phone?.trim();
    const company = r.Company?.trim();

    // email mandatory
    if (!email) {
      invalid++;
      return;
    }

    // duplicate by email only
    if (seenEmails.has(email)) {
      duplicates++;
      return;
    }

    seenEmails.add(email);

    cleaned.push({
      Name: name || "",
      Email: email,
      Phone: phone || "",      
      Company: company || ""
    });
  });

  return { cleaned, duplicates, invalid };
};



// download CSV
const downloadCSV = (data) => {
  if (!data.length) return;

  const headers = Object.keys(data[0]).join(",");
  const rows = data.map(r => Object.values(r).join(",")).join("\n");
  const csv = `${headers}\n${rows}`;

  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "cleaned_leads.csv";
  a.click();
};

/* ================= COMPONENT ================= */

export default function CsvLeadCleaner() {
  const fileRef = useRef(null);
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("No file chosen");
  const [result, setResult] = useState(null);

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (!f) return;

    setFile(f);
    setFileName(f.name);
    setResult(null);
  };

  const handleProcess = () => {
    if (!file) {
      alert("Please choose a CSV file first");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const rows = parseCSV(e.target.result);
      const cleanedResult = cleanLeads(rows);

      setResult({
        total: rows.length,
        ...cleanedResult
      });
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-8">

      {/* Choose File */}
      <input
        type="file"
        accept=".csv"
        ref={fileRef}
        onChange={handleFileChange}
        className="hidden"
      />

      <div
        onClick={() => fileRef.current.click()}
        className="border-2 border-dashed border-(--border) rounded-lg h-36
                   flex flex-col justify-center items-center cursor-pointer
                   bg-gray-50 hover:border-black transition"
      >
        <p className="font-semibold">Choose CSV File</p>
        <p className="text-sm text-gray-500 mt-1">{fileName}</p>
      </div>

      {/* Process Button */}
      <button
        onClick={handleProcess}
        className="w-full bg-black text-white py-3 rounded-lg
                   hover:bg-gray-800 transition"
      >
        Process CSV
      </button>

      {/* RESULT SECTION */}
      {result && (
        <div className="space-y-6">

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <Stat title="Total Rows" value={result.total} />
            <Stat title="Cleaned Rows" value={result.cleaned.length} />
            <Stat title="Duplicates Removed" value={result.duplicates} />
            <Stat title="Invalid Rows" value={result.invalid} />
          </div>

          {/* Preview Table */}
          <div className="border rounded-lg overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2 text-left">Name</th>
                  <th className="p-2 text-left">Email</th>
                  <th className="p-2 text-left">Phone</th>
                  <th className="p-2 text-left">Company</th>
                </tr>
              </thead>
              <tbody>
                {result.cleaned.slice(0, 5).map((r, i) => (
                  <tr key={i} className="border-t">
                    <td className="p-2">{r.Name}</td>
                    <td className="p-2">{r.Email}</td>
                    <td className="p-2">{r.Phone}</td>
                    <td className="p-2">{r.Company || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Download */}
          <button
            onClick={() => downloadCSV(result.cleaned)}
            className="w-full bg-green-600 text-white py-3 rounded-lg
                       hover:bg-green-700 transition"
          >
            Download Cleaned CSV
          </button>
        </div>
      )}
    </div>
  );
}

/* ================= STAT BOX ================= */

const Stat = ({ title, value }) => (
  <div className="bg-gray-100 p-4 rounded-lg">
    <p className="text-xs text-gray-500">{title}</p>
    <p className="text-xl font-bold">{value}</p>
  </div>
);
