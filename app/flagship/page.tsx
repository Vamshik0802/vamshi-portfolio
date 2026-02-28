"use client";

import Link from "next/link";

export default function Flagship() {
  return (
    <main className="min-h-screen bg-gray-950 text-white px-6 py-20">

      <Link href="/" className="text-blue-400 hover:text-blue-300">
        ← Back to Home
      </Link>

      {/* HEADER */}
      <section className="max-w-5xl mx-auto mt-10">
        <div className="text-sm text-gray-400">Flagship Project</div>

        <h1 className="text-5xl font-bold mt-4">
          Multi-Region Sales Data Pipeline & Analytics
        </h1>

        <p className="mt-6 text-gray-300 text-lg leading-relaxed">
          An end-to-end analytics pipeline built in R to integrate,
          clean, standardize, and analyze heterogeneous sales datasets
          across East, West, and Central regions to generate business insights.
        </p>
      </section>

      {/* BUSINESS PROBLEM */}
      <section className="max-w-5xl mx-auto mt-16">
        <h2 className="text-3xl font-bold">Business Problem</h2>

        <p className="mt-6 text-gray-300 leading-relaxed">
          A retail organization collected regional sales data in separate
          CSV and TXT files with inconsistent schemas, mixed date formats,
          currency inconsistencies, and no standardized shipping metrics.
          Leadership lacked reliable insight into regional profitability
          and operational efficiency.
        </p>
      </section>

      {/* PIPELINE */}
      <section className="max-w-6xl mx-auto mt-20">
        <h2 className="text-3xl font-bold">Pipeline Architecture</h2>

        <div className="mt-10 flex flex-wrap gap-4 items-center text-center">

          {[
            "Raw CSV & TXT Files",
            "Data Cleaning (tidyverse)",
            "Schema Standardization",
            "Feature Engineering",
            "EDA & Profit Analysis",
            "Insights & Reporting"
          ].map((step, index) => (
            <div key={index} className="flex items-center gap-4">
              <div className="bg-gray-900 border border-gray-800 px-6 py-4 rounded-xl">
                {step}
              </div>
              {index !== 5 && (
                <div className="text-gray-500 text-xl">→</div>
              )}
            </div>
          ))}

        </div>
      </section>

      {/* TECHNICAL IMPLEMENTATION */}
      <section className="max-w-5xl mx-auto mt-20">
        <h2 className="text-3xl font-bold">Technical Implementation</h2>

        <div className="mt-10 space-y-8 text-gray-300">

          <div>
            <h3 className="text-xl font-semibold text-white">
              Data Cleaning
            </h3>
            <ul className="list-disc list-inside mt-3 space-y-2">
              <li>Standardized column names across 3 datasets</li>
              <li>Converted mixed date formats to Date objects</li>
              <li>Cleaned currency and numeric inconsistencies</li>
              <li>Handled missing and malformed records</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-white">
              Data Integration
            </h3>
            <ul className="list-disc list-inside mt-3 space-y-2">
              <li>Merged East, West, and Central datasets</li>
              <li>Validated row counts and schema consistency</li>
              <li>Created unified structured dataset</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-white">
              Feature Engineering
            </h3>
            <ul className="list-disc list-inside mt-3 space-y-2">
              <li>Engineered Shipping Duration metric</li>
              <li>Calculated profit margins by region</li>
              <li>Generated sub-category performance metrics</li>
            </ul>
          </div>

        </div>
      </section>

      {/* IMPACT */}
      <section className="max-w-5xl mx-auto mt-20">
        <h2 className="text-3xl font-bold">Impact</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-10 text-center">

          <div>
            <div className="text-3xl font-bold text-blue-400">3</div>
            <div className="text-gray-400 mt-2">Datasets Integrated</div>
          </div>

          <div>
            <div className="text-3xl font-bold text-blue-400">20+</div>
            <div className="text-gray-400 mt-2">Columns Standardized</div>
          </div>

          <div>
            <div className="text-3xl font-bold text-blue-400">5+</div>
            <div className="text-gray-400 mt-2">Business KPIs Engineered</div>
          </div>

          <div>
            <div className="text-3xl font-bold text-blue-400">
              Regional Insights
            </div>
            <div className="text-gray-400 mt-2">
              Profitability & Shipping Trends
            </div>
          </div>

        </div>
      </section>

      {/* LINKS */}
      <section className="max-w-5xl mx-auto mt-20 text-center">
        <div className="flex flex-wrap justify-center gap-4">

          <a
            href="https://github.com/Vamshik0802/r-sales-data-integration-analysis"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg transition"
          >
            View GitHub Repository
          </a>

          <a
            href="https://public.tableau.com/app/profile/vamshi.krishna8/viz/SalesDashboard_17325104843370/Dashboard1"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-gray-700 hover:bg-gray-800 px-6 py-3 rounded-lg transition"
          >
            View Dashboard Output
          </a>

        </div>
      </section>

    </main>
  );
}