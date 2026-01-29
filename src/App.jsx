import React, { useState } from "react";

// Components

import LeadPreviewTable from "./components/LeadPreviewTable";
import Cards from "./components/Cards";
import Privacy from "./components/Privacy";
import CsvLeadCleaner from "./components/CsvLeadCleaner";

// Utilities
import * as helpers from "./utils/helpers"; //

export default function App() {
  const [csvData, setCsvData] = useState([]); // state for table data

  return (
    <div className="bg-[var(--background)] min-h-screen text-[var(--foreground)] font-secondary">

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 pt-12 text-center">
        <h1 className="heading mb-4">CSV Lead Cleaner</h1>
        <p className="description max-w-3xl mx-auto mb-6 text-center">
          Clean your lead lists instantly. Remove duplicates, normalize columns,
          and download a CRM-ready CSV — all inside your browser. No login. No server. Fully offline.
        </p>
      </section>

      {/* CSV Upload & Preview Section */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <h2 className="subheading text-center mb-6">Upload your CSV</h2>
        <div className="w-full bg-[var(--card)] p-6 rounded-xl shadow-lg max-w-3xl mx-auto space-y-6">


          {/* Preview Table */}
          <LeadPreviewTable data={csvData} />

          {/* CSV Lead Cleaner */}
          <CsvLeadCleaner csvText={csvDataToText(csvData)} helpers={helpers} />

        </div>
      </section>

      {/* Feature Cards Section */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <h2 className="subheading text-center mb-6">Key Features</h2>
        <Cards />
      </section>

      {/* Privacy Section */}
      <section className="bg-[var(--background)] py-10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Privacy />
        </div>
      </section>

    </div>
  );
}

/* ================================
   Helper: convert csvData array to CSV string
================================ */
function csvDataToText(data) {
  if (!data || !data.length) return "";

  const headers = Object.keys(data[0]);
  const rows = data.map(row => headers.map(h => row[h]).join(",")).join("\n");
  return [headers.join(","), rows].join("\n");
}
