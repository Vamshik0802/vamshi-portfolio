"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {
  const roles = ["Data Engineer", "Data Analyst"];
  const [roleIndex, setRoleIndex] = useState(0);

  const pipeline = [
    {
      id: "ingest",
      title: "Ingest",
      subtitle: "CSV / API",
      value:
        "Built ingestion jobs with retry logic + schema checks to prevent bad loads.",
      metric: "99% fewer failed loads",
    },
    {
      id: "storage",
      title: "Store",
      subtitle: "S3 / Raw Zone",
      value:
        "Organized raw data by partitions and optimized retention costs.",
      metric: "Lower storage cost",
    },
    {
      id: "etl",
      title: "Transform",
      subtitle: "ETL",
      value:
        "Standardized joins + validation rules for trusted data.",
      metric: "35% quality improvement",
    },
    {
      id: "model",
      title: "Model",
      subtitle: "Warehouse / dbt",
      value:
        "Designed star schema to speed up analytics queries.",
      metric: "3× faster queries",
    },
    {
      id: "bi",
      title: "BI",
      subtitle: "Dashboards",
      value:
        "Delivered executive dashboards with automated refresh.",
      metric: "Real-time visibility",
    },
  ];

  const [activeStep, setActiveStep] = useState(pipeline[0]);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <main className="min-h-screen bg-gray-950 text-white relative overflow-hidden">

      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/40 via-gray-950 to-gray-950" />
        <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-blue-600/15 blur-3xl" />
      </div>

      {/* HERO */}
      <section className="flex flex-col items-center text-center px-6 py-28">
        <Image
          src="/pic.png"
          alt="Vamshi Krishna"
          width={150}
          height={150}
          className="rounded-2xl shadow-2xl border border-gray-800 transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_35px_rgba(59,130,246,0.35)]"
        />

        <h1 className="text-5xl font-bold mt-6">Vamshi Krishna</h1>

        <div className="mt-4 text-xl">
          <span className="text-gray-400">I’m a </span>
          <span className="text-blue-400 font-semibold">
            {roles[roleIndex]}
          </span>
          <span className="text-gray-400">
            {" "}specializing in data platforms and business intelligence.
          </span>
        </div>

        <p className="mt-6 max-w-2xl text-gray-300">
          I design reliable data pipelines and deliver analytical insights
          that transform raw data into actionable business decisions.
        </p>

        <div className="mt-8 flex gap-4 flex-wrap justify-center">
          <Link href="/flagship" className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700 transition">
            View Flagship Project
          </Link>
          <a href="#projects" className="border border-gray-400 px-6 py-3 rounded-lg hover:bg-gray-800 transition">
            View Projects
          </a>
          <a href="#contact" className="border border-gray-400 px-6 py-3 rounded-lg hover:bg-gray-800 transition">
            Contact Me
          </a>
        </div>
      </section>
 {/* FEATURED PROJECTS */}
      <section id="projects" className="w-full max-w-6xl mx-auto px-6 py-20">
        <div className="text-center">
          <h2 className="text-4xl font-bold">Featured Projects</h2>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* EXCEL PROJECT */}
          <div className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6">
            <div className="text-sm text-gray-400">Excel + Statistical Modeling</div>
            <h3 className="text-2xl font-bold mt-2">
              Climate Change Business Decision Model
            </h3>
            <p className="text-gray-300 mt-3">
              Regression, ANOVA, forecasting, and sensitivity analysis to evaluate
              global temperature outcomes under intervention scenarios.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/projects/climate-decision-model.xlsx"
                download
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm hover:bg-blue-700 transition"
              >
                Download Excel Model
              </a>

              <a
                href="/projects/climate-decision-report.pdf"
                target="_blank"
                className="rounded-lg border border-gray-800 px-4 py-2 text-sm hover:bg-gray-800 transition"
              >
                View Full Report
              </a>
            </div>
          </div>

          {/* TABLEAU PROJECT */}
          <div className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6">
            <div className="text-sm text-gray-400">Tableau Public</div>
            <h3 className="text-2xl font-bold mt-2">
              Sales Performance Dashboard
            </h3>
            <p className="text-gray-300 mt-3">
              Interactive dashboard analyzing multi-year sales and geographic trends.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://public.tableau.com/app/profile/vamshi.krishna8/viz/SalesDashboard_17325104843370/Dashboard1"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm hover:bg-blue-700 transition"
              >
                View Live Dashboard
              </a>

              <a
                href="https://public.tableau.com/app/profile/vamshi.krishna8/vizzes"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-gray-800 px-4 py-2 text-sm hover:bg-gray-800 transition"
              >
                View All Tableau Projects
              </a>
            </div>
          </div>

          {/* R PROJECT */}
          <div className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6">
            <div className="text-sm text-gray-400">R + Data Integration</div>
            <h3 className="text-2xl font-bold mt-2">
              Multi-Region Sales Integration
            </h3>
            <p className="text-gray-300 mt-3">
              Integrated CSV and TXT datasets, cleaned inconsistencies,
              and performed profitability & shipping analytics.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://github.com/Vamshik0802/r-sales-data-integration-analysis/blob/main/Multi-Region%20Sales%20Data%20Integration%20%26%20Shipping%20Analytics%20(R).Rmd"
                target="_blank"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm hover:bg-blue-700 transition"
              >
                View Code
              </a>

              <a
                href="https://github.com/Vamshik0802/r-sales-data-integration-analysis/blob/main/Multi-Region%20Sales%20Data%20Integration%20%26%20Shipping%20Analytics%20Report.docx"
                target="_blank"
                className="rounded-lg border border-gray-800 px-4 py-2 text-sm hover:bg-gray-800 transition"
              >
                View Report
              </a>
              {/* NEW BUTTON */}
              <a
                href="https://github.com/Vamshik0802?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-blue-600 px-4 py-2 text-sm text-blue-400 hover:bg-blue-600/20 transition"
              >
                View Other R Projects
              </a>
            </div>
          </div>

        </div>
      </section>
    

      {/* TECHNICAL PROJECTS */}
      <section className="w-full max-w-6xl mx-auto px-6 py-20">
        <div className="text-center">
          <h2 className="text-4xl font-bold">Technical Projects</h2>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6">
            <div className="text-sm text-gray-400">Python Application</div>
            <h3 className="text-2xl font-bold mt-2">
              Secure Online Voting System
            </h3>
            <p className="text-gray-300 mt-3">
              Built using Python & CustomTkinter with authentication and vote aggregation logic.
            </p>
            <div className="mt-6">
              <a
                href="https://github.com/Vamshik0802/online-voting-system"
                target="_blank"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm hover:bg-blue-700 transition"
              >
                View on GitHub
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6">
            <div className="text-sm text-gray-400">AI + RAG System</div>
            <h3 className="text-2xl font-bold mt-2">
              Local Retrieval-Augmented Generation System
            </h3>
            <p className="text-gray-300 mt-3">
              Built a local RAG system using embeddings and vector search
              for document-based semantic question answering.
            </p>
            <div className="mt-6">
              <a
                href="https://github.com/Vamshik0802/build_your_local_RAG_system"
                target="_blank"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm hover:bg-blue-700 transition"
              >
                View on GitHub
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* CONTACT */}
<section id="contact" className="relative py-24 overflow-hidden">

  {/* Soft Glow Background */}
  <div className="absolute inset-0 -z-10 flex justify-center">
    <div className="w-[500px] h-[300px] bg-blue-600/10 blur-3xl rounded-full" />
  </div>

  <div className="max-w-4xl mx-auto px-6 text-center">

    <h2 className="text-4xl font-bold mb-6">Let’s Connect</h2>

    <p className="text-gray-400 mb-12">
      Open to Data Engineering, Analytics, and AI-driven opportunities.
      Feel free to reach out.
    </p>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

      {/* Email */}
      <a
        href="mailto:evamshi802@gmail.com"
        className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6 transition hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/20"
      >
        <div className="text-sm text-gray-400">Email</div>
        <div className="mt-2 font-semibold text-lg">
          evamshi802@gmail.com
        </div>
      </a>

      {/* LinkedIn */}
      <a
        href="https://linkedin.com/in/e-vamshi8"
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6 transition hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/20"
      >
        <div className="text-sm text-gray-400">LinkedIn</div>
        <div className="mt-2 font-semibold text-lg">
          linkedin.com/in/e-vamshi8
        </div>
      </a>

      {/* GitHub */}
      <a
        href="https://github.com/Vamshik0802"
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6 transition hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/20"
      >
        <div className="text-sm text-gray-400">GitHub</div>
        <div className="mt-2 font-semibold text-lg">
          github.com/Vamshik0802
        </div>
      </a>

    </div>

  </div>
</section>
 </main>
  );
}
