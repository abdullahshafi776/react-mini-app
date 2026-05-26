import { createClient } from "@supabase/supabase-js";
import type { Product } from "../types";

const supabaseUrl = "https://qwcsjvllhrrqilmbqlet.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF3Y3NqdmxsaHJycWlsbWJxbGV0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk4MTIzODcsImV4cCI6MjA5NTM4ODM4N30.3iBJdZ5Hn9NRgAt2Hw1MdHpQy9ZYGTFcUdIqae3KTrk";

const supabase = createClient(supabaseUrl, supabaseKey);

export async function getProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select("id, title, category");

  if (error) {
    throw error;
  }

  return (data ?? []) as Product[];
}

export async function createProduct(product: Omit<Product, "id">) {
  const { data, error } = await supabase
    .from("products")
    .insert([{ title: product.title, category: product.category }])
    .select("id, title, category")
    .single();

  if (error) {
    throw error;
  }

  return data as Product;
}

export async function updateProduct(id: number, product: Omit<Product, "id">) {
  const { data, error } = await supabase
    .from("products")
    .update({ title: product.title, category: product.category })
    .eq("id", id)
    .select("id, title, category")
    .single();

  if (error) {
    throw error;
  }

  return data as Product;
}

export async function deleteProduct(id: number) {
  const { error } = await supabase.from("products").delete().eq("id", id);

  if (error) {
    throw error;
  }

  return true;
}

export async function deleteAllProducts() {
  const { error } = await supabase.from("products").delete().neq("id", 0);

  if (error) {
    throw error;
  }

  return true;
}
