import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Product } from "../types";
import { ConfirmModal } from "../components/ConfirmModal";
import { ProductForm } from "../components/ProductForm";
import { ProductTable } from "../components/ProductTable";

type ProductListPageProps = {
  products: Product[];
  loading: boolean;
  onCreate: (payload: { title: string; category: string }) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
  onDeleteAll: () => Promise<void>;
};

export function ProductListPage({
  products,
  loading,
  onCreate,
  onDelete,
  onDeleteAll,
}: ProductListPageProps) {
  const navigate = useNavigate();
  const [pendingDelete, setPendingDelete] = useState<Product | null>(null);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid gap-8 xl:grid-cols-[420px_minmax(0,1fr)]">
        <div>
          <h2 className="mb-4 text-xl font-semibold text-white">
            Add New product
          </h2>
          <ProductForm submitLabel="Create product" onSubmit={onCreate} />
        </div>

        <div className="space-y-6">
          {loading ? (
            <div className="rounded-3xl border border-slate-700 bg-slate-950/95 p-12 text-center text-slate-400">
              Loading products…
            </div>
          ) : (
            <ProductTable
              products={products}
              onEdit={(product) => navigate(`/updateProduct/${product.id}`)}
              onDelete={(product) => setPendingDelete(product)}
              onDeleteAll={onDeleteAll}
            />
          )}
        </div>
      </div>

      <ConfirmModal
        open={Boolean(pendingDelete)}
        title="Delete product"
        description={
          pendingDelete
            ? `Are you sure you want to delete this product “${pendingDelete.title}”?`
            : ""
        }
        confirmText="Delete"
        onConfirm={async () => {
          if (!pendingDelete) return;
          await onDelete(pendingDelete.id);
          setPendingDelete(null);
        }}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
