"use client";

import { useState, useEffect } from "react";
import { createClient } from "../utils/supabase/client";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  // Placeholder data for sidebar and notes
  const sidebarLinks = [
    { label: "Dashboard", active: true },
    { label: "All Notes" },
    { label: "Files & PDFs" },
    { label: "Bookmarks" },
  ];
  const subjects = ["Mathematics", "Biology", "CS 101", "Literature"];
  const notes = [
    {
      category: "Mathematics",
      categoryColor: "bg-yellow-700 text-yellow-200",
      title: "Calculus — Limits",
      snippet:
        "Review of ε-δ definition and squeeze theorem applications in single-variable...",
      meta: "2 days ago",
      type: "Note",
    },
    {
      category: "CS 101",
      categoryColor: "bg-blue-800 text-blue-200",
      title: "Big-O Notation",
      snippet:
        "Time complexity analysis for sorting algorithms. Merge sort O(n log n)...",
      meta: "4 days ago",
      type: "PDF",
    },
    {
      category: "Biology",
      categoryColor: "bg-green-800 text-green-200",
      title: "Cell Mitosis",
      snippet:
        "Phases of mitosis: prophase, metaphase, anaphase, telophase. Diagrams...",
      meta: "1 week ago",
      type: "Image",
    },
  ];

  return (
    <div className="min-h-screen flex bg-[var(--bg)]">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-[var(--bg2)] border-r border-[var(--border)] py-6 px-4">
        <div className="mb-8">
          <span className="text-xs uppercase tracking-widest text-[var(--muted)] font-semibold">
            Workspace
          </span>
          <nav className="mt-4 flex flex-col gap-1">
            {sidebarLinks.map((link) => (
              <button
                key={link.label}
                className={`text-left px-4 py-2 rounded-lg font-medium transition-colors ${
                  link.active
                    ? "bg-[var(--card-bg)] text-amber-400"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg3)]"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="mb-4">
          <span className="text-xs uppercase tracking-widest text-[var(--muted)] font-semibold">
            Subjects
          </span>
          <ul className="mt-4 flex flex-col gap-2">
            {subjects.map((subject) => (
              <li key={subject} className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--muted)]"></span>
                <span className="text-[var(--muted)] text-sm">{subject}</span>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="flex items-center justify-between px-6 py-6 border-b border-[var(--border)] bg-[var(--bg)]">
          <div className="text-xl font-serif-display font-bold tracking-tight text-[var(--text)]">
            Dashboard
          </div>
          <div className="w-full max-w-md ml-8">
            <input
              type="text"
              placeholder="Search notes..."
              className="w-full px-4 py-2 rounded-lg bg-[var(--bg2)] border border-[var(--border)] text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-amber-400 placeholder-[var(--muted)]"
            />
          </div>
        </header>

        {/* Recent Notes */}
        <section className="flex-1 px-6 py-10 bg-[var(--bg)]">
          <h2 className="text-2xl font-bold text-[var(--text)] mb-6">
            Recent Notes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {notes.map((note, idx) => (
              <div
                key={note.title}
                className="rounded-2xl bg-[var(--card-bg)] border border-[var(--border)] shadow-lg shadow-[var(--card-glow)] p-6 flex flex-col gap-4 animate-fade-up"
                style={{ animationDelay: `${0.1 * idx}s` }}
              >
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold w-fit ${note.categoryColor}`}
                >
                  {note.category}
                </span>
                <div>
                  <div className="font-serif-display text-lg font-bold text-[var(--text)] mb-1">
                    {note.title}
                  </div>
                  <div className="text-[var(--muted)] text-sm leading-snug line-clamp-2">
                    {note.snippet}
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-[var(--muted)] mt-auto pt-2">
                  <span>{note.meta}</span>
                  <span className="flex items-center gap-1">
                    {note.type === "Note" && <span className="">📝 Note</span>}
                    {note.type === "PDF" && <span className="">📄 PDF</span>}
                    {note.type === "Image" && (
                      <span className="">🖼️ Image</span>
                    )}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
