import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Product } from "../types";
import { ProductForm } from "../components/ProductForm";

type UpdateProductPageProps = {
  products: Product[];
  onUpdate: (
    id: number,
    payload: { title: string; category: string },
  ) => Promise<void>;
};

export function UpdateProductPage({
  products,
  onUpdate,
}: UpdateProductPageProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [formInitial, setFormInitial] = useState({ title: "", category: "" });

  useEffect(() => {
    if (!id) {
      return;
    }

    const found = products.find((item) => item.id === Number(id)) || null;
    setProduct(found);

    if (found) {
      setFormInitial({ title: found.title, category: found.category });
    }
  }, [id, products]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-white">
          Edit product details
        </h1>
      </div>

      <div className="max-w-2xl">
        <ProductForm
          initialValues={formInitial}
          submitLabel="Save changes"
          onSubmit={async (payload) => {
            await onUpdate(product.id, payload);
            navigate("/");
          }}
        />
      </div>
    </div>
  );
}
