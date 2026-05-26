import type { Product } from "../types";

type ProductTableProps = {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
  onDeleteAll: () => Promise<void>;
};

export function ProductTable({
  products,
  onEdit,
  onDelete,
  onDeleteAll,
}: ProductTableProps) {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="mb-4 text-xl font-semibold text-white">Product List</h2>
        <button
          type="button"
          onClick={() => onDeleteAll()}
          className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-500 hover:shadow-md hover:shadow-rose-500/20 cursor-pointer"
        >
          Delete All
        </button>
      </div>
      <div className="overflow-hidden rounded-3xl border border-slate-700 bg-slate-950/95 shadow-xl shadow-slate-950/20">
        <table className="min-w-full divide-y divide-slate-700 text-left text-sm text-slate-200">
          <thead className="bg-slate-900/90 text-slate-300">
            <tr>
              <th className="px-6 py-4 font-semibold">Product</th>
              <th className="px-6 py-4 font-semibold">Category</th>
              <th className="px-6 py-4 font-semibold">Update</th>
              <th className="px-6 py-4 font-semibold">Delete</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 bg-slate-950">
            {products.map((product) => (
              <tr key={product.id} className="transition hover:bg-slate-900/70">
                <td className="px-6 py-4 font-medium text-slate-100">
                  {product.title}
                </td>
                <td className="px-6 py-4 text-slate-300">{product.category}</td>
                <td className="px-6 py-4">
                  <button
                    type="button"
                    onClick={() => onEdit(product)}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-sky-300 transition hover:border-sky-400 hover:text-white hover:shadow-md hover:shadow-sky-500/20 cursor-pointer"
                  >
                    <span>Update</span>
                  </button>
                </td>
                <td className="px-6 py-4">
                  <button
                    type="button"
                    onClick={() => onDelete(product)}
                    className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-500 hover:shadow-md hover:shadow-rose-500/20 cursor-pointer"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
