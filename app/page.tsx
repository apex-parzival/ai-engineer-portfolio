"use client"

import { useState } from "react"
import AnimatedBackground from "./components/AnimatedBackground"


/* ---------------- PROJECT DATA ---------------- */
const projects = [
  {
    title: "ABHIMANYU",
    shortDesc:
      "Computer vision system using ML models to estimate elephant weight from images.",
    fullDesc:
      "ABHIMANYU is an AI-driven computer vision system designed to estimate elephant weight from image data. The system extracts visual features and maps them to weight predictions, reducing the need for invasive physical measurement in wildlife research.",
    tech: ["Python", "CNN", "OpenCV", "Image Processing"],
    metrics: [
      "Prediction accuracy: ~87%",
      "Dataset: 1,200+ wildlife images",
      "Inference latency: <300ms"
    ],
    role:
      "Designed the full ML pipeline including data preprocessing, feature extraction, model training, and evaluation on real-world wildlife imagery."
  },
  {
    title: "Personalized Medicine",
    shortDesc:
      "Transformer-based NLP system for predicting genetic mutations from medical text.",
    fullDesc:
      "This project uses transformer-based NLP models to predict genetic mutations from biomedical text. Built on BioBERT, it enables accurate mutation classification to support personalized cancer treatment decisions.",
    tech: ["Python", "HuggingFace", "BioBERT", "NLP"],
    metrics: [
      "F1-score: 0.82",
      "Precision: 0.85",
      "Trained on clinical text datasets"
    ],
    role:
      "Implemented the NLP pipeline, fine-tuned BioBERT, handled tokenization and labeling, and evaluated performance using standard classification metrics."
  },
  {
    title: "BINKS",
    shortDesc:
      "AI-powered waste classification system integrated with IoT and blockchain.",
    fullDesc:
      "BINKS is a smart waste management system combining ML-based waste classification with IoT sensors and blockchain-based incentives to encourage responsible disposal behavior.",
    tech: ["Machine Learning", "IoT", "ESP32", "Blockchain"],
    metrics: [
      "Classification accuracy: ~90%",
      "Real-time IoT integration",
      "Automated reward allocation"
    ],
    role:
      "Developed and trained ML classification models, integrated predictions with IoT data streams, and contributed to AI system design and decision logic."
  }
]


/* ---------------- PAGE ---------------- */
export default function Home() {
  const [activeProject, setActiveProject] = useState<any>(null)

  return (
    <>
      <AnimatedBackground />

      <main
        className="min-h-screen text-zinc-100 px-6 md:px-20
        bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))]
        from-indigo-900/20 via-zinc-950 to-black"
      >
        {/* FLOATING RESUME BUTTON */}
        <a
  href="/MohammedYaseen_Resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="
    fixed top-6 right-6 z-50
    px-5 py-3 rounded-full
    bg-white text-black font-medium
    shadow-lg
    hover:scale-105 hover:bg-zinc-200
    transition-all
  "
>
  Resume
</a>


        {/* HERO */}
        <section className="py-36 relative">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />

          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight">
            AI Engineer
          </h1>

          <p className="mt-8 text-xl md:text-2xl text-zinc-400 max-w-2xl">
            Designing intelligent systems that learn, adapt, and deliver real-world impact.
          </p>

          <div className="mt-10 flex gap-4">
            <a
              href="#projects"
              className="px-7 py-3 bg-white text-black rounded-lg font-medium
              hover:bg-zinc-200 hover:scale-[1.02] transition-all"
            >
              View Projects
            </a>

            <a
              href="https://github.com/apex-parzival"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3 border border-zinc-700 rounded-lg
              hover:border-indigo-500 hover:text-indigo-300 hover:scale-[1.02]
              transition-all"
            >
              GitHub
            </a>
          </div>
        </section>

        <div className="h-px w-full bg-gradient-to-r from-transparent via-zinc-700/50 to-transparent my-24" />

        {/* ABOUT */}
       {/* ABOUT */}
<section className="py-24 max-w-4xl">
  <h2 className="text-3xl font-semibold mb-6">About</h2>

  <p className="text-zinc-400 leading-relaxed mb-10">
    I’m Yaseen, an AI Engineer focused on building practical machine learning systems.
    My work spans computer vision, NLP, and deep learning, with experience designing
    end-to-end pipelines from data preprocessing to model evaluation and deployment
    in real-world scenarios.
  </p>

  {/* ACHIEVEMENTS */}
  <div>
    <h3 className="text-xl font-semibold mb-4 text-white">
      Achievements
    </h3>

    <ul className="space-y-4 text-zinc-400">
      <li className="flex gap-3">
        <span className="text-indigo-300">•</span>
        <span>
          <strong className="text-white">1st Runner-Up</strong> at Codethon organized by
          RBIH (Reserve Bank Innovation Hub) at IIIT Bengaluru.
        </span>
      </li>

      <li className="flex gap-3">
        <span className="text-indigo-300">•</span>
        <span>
          <strong className="text-white">Best Project Award</strong> at Quant-A-Maze,
          NMIT Bengaluru.
        </span>
      </li>

      <li className="flex gap-3">
        <span className="text-indigo-300">•</span>
        <span>
          <strong className="text-white">2nd Runner-Up</strong> in a 3-hour website building
          competition organized by Dayananda Sagar University.
        </span>
      </li>
    </ul>
  </div>
</section>

        <div className="h-px w-full bg-gradient-to-r from-transparent via-zinc-700/50 to-transparent my-24" />

        {/* PROJECTS */}
        <section id="projects" className="py-24">
  <h2 className="text-3xl font-semibold mb-10">Selected Projects</h2>

  <div className="grid md:grid-cols-3 gap-10">
    {projects.map((p) => (
      <div
        key={p.title}
        onClick={() => setActiveProject(p)}
        className="
          cursor-pointer
          rounded-2xl
          p-8
          bg-white/5 backdrop-blur
          border border-white/10
          hover:border-indigo-500/60
          hover:-translate-y-1
          transition-all duration-300
        "
      >
        {/* TITLE */}
        <h3 className="text-2xl font-semibold text-white">
          {p.title}
        </h3>

        {/* SHORT DESCRIPTION — ALWAYS VISIBLE */}
        <p className="mt-4 text-zinc-400 leading-relaxed line-clamp-2">
          {p.shortDesc}
        </p>

        {/* CLICK HINT */}
        <p className="mt-6 text-sm text-indigo-300">
          Click to view full details →
        </p>
      </div>
    ))}
  </div>
</section>


        <div className="h-px w-full bg-gradient-to-r from-transparent via-zinc-700/50 to-transparent my-24" />

        {/* SKILLS */}
        <section className="py-24 max-w-5xl">
          <h2 className="text-3xl font-semibold mb-10">Skills</h2>

          <div className="grid md:grid-cols-4 gap-10">
            {[
              ["Machine Learning", ["Python", "NumPy", "Pandas", "Scikit-learn"]],
              ["Deep Learning", ["PyTorch", "TensorFlow", "CNNs", "Transformers"]],
              ["AI Domains", ["Computer Vision", "NLP", "Predictive Modeling"]],
              ["Tools", ["Git", "Docker", "APIs", "Cloud Basics"]]
            ].map(([title, skills]: any) => (
              <div key={title}>
                <p className="mb-4 font-semibold text-white">{title}</p>
                <div className="flex flex-wrap gap-3">
                  {skills.map((s: string) => (
                    <span
                      key={s}
                      className="px-4 py-2 rounded-full bg-zinc-800 text-sm text-zinc-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="py-24 pb-40">
          <h2 className="text-3xl font-semibold mb-4">Let’s Connect</h2>
          <p className="text-zinc-400 mb-6">
            Interested in building intelligent systems together?
          </p>

          <div className="flex gap-6 text-lg">
            <a
              href="mailto:your.email@example.com"
              className="underline hover:text-indigo-300 transition-colors"
            >
              Email
            </a>
            <a
              href="https://github.com/apex-parzival"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-indigo-300 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/mohammedyaseen-sutar-6b0a9b195/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-indigo-300 transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </section>
      </main>

      {/* MODAL */}
      {activeProject && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center px-6">
          <div className="max-w-2xl w-full bg-zinc-900 rounded-2xl p-8 relative">
            <button
              onClick={() => setActiveProject(null)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white"
            >
              ✕
            </button>

            <h2 className="text-3xl font-bold mb-4">
              {activeProject.title}
            </h2>

            <p className="text-zinc-400 mb-6">
              {activeProject.fullDesc}
            </p>

            <h3 className="font-semibold mb-2">Tech Stack</h3>
            <div className="flex flex-wrap gap-3 mb-6">
              {activeProject.tech.map((t: string) => (
                <span
                  key={t}
                  className="px-4 py-2 rounded-full bg-zinc-800 text-sm text-zinc-300"
                >
                  {t}
                </span>
              ))}
            </div>

            <h3 className="font-semibold mb-2">My Role</h3>
            <p className="text-zinc-400">{activeProject.role}</p>
          </div>
        </div>
      )}
    </>
  )
}
