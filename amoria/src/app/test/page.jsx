import { supabase } from "@/lib/supabase";

export default async function TestPage() {

  const { data, error } = await supabase
    .from("products")
    .select("*");

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold">
        Supabase Connected ✅
      </h1>

      <pre className="mt-5">
        {JSON.stringify({ data, error }, null, 2)}
      </pre>

    </div>
  );
}