import { useEffect, useState, type FormEvent } from "react";
import type { Product } from "../types";

type ProductFormProps = {
  initialValues?: Partial<Pick<Product, "title" | "category">>;
  submitLabel: string;
  onSubmit: (product: {
    title: string;
    category: string;
  }) => Promise<void> | void;
};

export function ProductForm({
  initialValues = { title: "", category: "" },
  submitLabel,
  onSubmit,
}: ProductFormProps) {
  const [title, setTitle] = useState(initialValues.title || "");
  const [category, setCategory] = useState(initialValues.category || "");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setTitle(initialValues.title || "");
    setCategory(initialValues.category || "");
  }, [initialValues.title, initialValues.category]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!title.trim() || !category.trim()) {
      return;
    }

    setIsSaving(true);
    await onSubmit({ title: title.trim(), category: category.trim() });
    setIsSaving(false);
    setTitle("");
    setCategory("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-3xl border border-slate-700 bg-slate-950/95 p-6 shadow-xl shadow-slate-950/20"
    >
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-200">
          Product Title
        </label>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="e.g. Wireless Headphones"
          className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
        />
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-200">
          Category
        </label>
        <input
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          placeholder="e.g. Audio"
          className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
        />
      </div>
      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={isSaving}
      >
        {isSaving ? "Saving…" : submitLabel}
      </button>
    </form>
  );
}
