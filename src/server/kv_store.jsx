import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

export const set = async (key, value) => {
  const { error } = await supabase.from("kv_store_de1c3c83").upsert({ key, value });
  if (error) throw new Error(error.message);
};

export const get = async (key) => {
  const { data, error } = await supabase
    .from("kv_store_de1c3c83")
    .select("value")
    .eq("key", key)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data?.value;
};

// ...and similar for del, mset, mget, mdel, getByPrefix
