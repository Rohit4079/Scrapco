// kv_store.jsx
import { createClient } from "@supabase/supabase-js";

// Initialize Supabase client for browser environment
const supabase = createClient(
  process.env.REACT_APP_SUPABASE_URL,
  process.env.REACT_APP_SUPABASE_ANON_KEY // Use anon/public key for frontend
);

// Set stores a key-value pair in the database.
export const set = async (key, value) => {
  const { error } = await supabase.from("kv_store_de1c3c83").upsert({ key, value });
  if (error) throw new Error(error.message);
};

// Get retrieves a key-value pair from the database.
export const get = async (key) => {
  const { data, error } = await supabase
    .from("kv_store_de1c3c83")
    .select("value")
    .eq("key", key)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data?.value;
};

// Delete deletes a key-value pair from the database.
export const del = async (key) => {
  const { error } = await supabase.from("kv_store_de1c3c83").delete().eq("key", key);
  if (error) throw new Error(error.message);
};

// Sets multiple key-value pairs in the database.
export const mset = async (keys, values) => {
  const { error } = await supabase.from("kv_store_de1c3c83").upsert(
    keys.map((k, i) => ({ key: k, value: values[i] }))
  );
  if (error) throw new Error(error.message);
};

// Gets multiple key-value pairs from the database.
export const mget = async (keys) => {
  const { data, error } = await supabase.from("kv_store_de1c3c83").select("value").in("key", keys);
  if (error) throw new Error(error.message);
  return data?.map((d) => d.value) ?? [];
};

// Deletes multiple key-value pairs from the database.
export const mdel = async (keys) => {
  const { error } = await supabase.from("kv_store_de1c3c83").delete().in("key", keys);
  if (error) throw new Error(error.message);
};

// Search for key-value pairs by prefix.
export const getByPrefix = async (prefix) => {
  const { data, error } = await supabase
    .from("kv_store_de1c3c83")
    .select("key, value")
    .like("key", `${prefix}%`);
  if (error) throw new Error(error.message);
  return data?.map((d) => d.value) ?? [];
};
