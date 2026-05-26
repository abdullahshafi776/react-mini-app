import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  deleteAllProducts,
} from "./lib/supabase";
import { ProductListPage } from "./pages/ProductListPage";
import { UpdateProductPage } from "./pages/UpdateProductPage";
import type { Product } from "./types";

const storageKey = "product-manager-products";

const sampleProducts: Product[] = [
  { id: 1, title: "Noise-Cancelling Headphones", category: "Audio" },
  { id: 2, title: "Minimalist Desk Lamp", category: "Office" },
  { id: 3, title: "Ergonomic Keyboard", category: "Accessories" },
  { id: 4, title: "Smart Water Bottle", category: "Wellness" },
  { id: 5, title: "Streaming Webcam", category: "Video" },
];

function getInitialProducts() {
  if (typeof window === "undefined") {
    return sampleProducts;
  }

  const saved = window.localStorage.getItem(storageKey);
  if (!saved) {
    return sampleProducts;
  }

  try {
    const parsed = JSON.parse(saved) as Product[];
    return parsed.length ? parsed : sampleProducts;
  } catch {
    return sampleProducts;
  }
}

function App() {
  const [products, setProducts] = useState<Product[]>(getInitialProducts);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getProducts();
        if (data.length) {
          setProducts(data);
        }
      } catch (error) {
        console.warn("Supabase fetch failed:", error);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const handleCreateProduct = async (payload: {
    title: string;
    category: string;
  }) => {
    try {
      const newProduct = await createProduct(payload);
      setProducts((current) => [newProduct, ...current]);
    } catch (error) {
      console.warn("Supabase create failed:", error);
      setProducts((current) => [
        {
          id: Number(`local-${Date.now()}`),
          title: payload.title,
          category: payload.category,
        },
        ...current,
      ]);
    }
  };

  const handleUpdateProduct = async (
    id: number,
    payload: { title: string; category: string },
  ) => {
    try {
      const updatedProduct = await updateProduct(id, payload);
      setProducts((current) =>
        current.map((item) => (item.id === id ? updatedProduct : item)),
      );
    } catch (error) {
      console.warn("Supabase update failed:", error);
      setProducts((current) =>
        current.map((item) =>
          item.id === id ? { ...item, ...payload } : item,
        ),
      );
    }
  };

  const handleDeleteProduct = async (id: number) => {
    try {
      await deleteProduct(id);
    } catch (error) {
      console.warn("Supabase delete failed:", error);
    } finally {
      setProducts((current) => current.filter((item) => item.id !== id));
    }
  };

  const handleDeleteAllProducts = async () => {
    try {
      await deleteAllProducts();
    } catch (error) {
      console.warn("Supabase delete all failed:", error);
    } finally {
      setProducts([]);
    }
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <Routes>
          <Route
            path="/"
            element={
              <ProductListPage
                products={products}
                loading={loading}
                onCreate={handleCreateProduct}
                onDelete={handleDeleteProduct}
                onDeleteAll={handleDeleteAllProducts}
              />
            }
          />
          <Route
            path="/updateProduct/:id"
            element={
              <UpdateProductPage
                products={products}
                onUpdate={handleUpdateProduct}
              />
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
