import { createClient } from "@supabase/supabase-js";

// Salvează înscrierea din pop-up în tabelul `inscrieri_teodora`.
// Lovable completează singur VITE_SUPABASE_URL și VITE_SUPABASE_ANON_KEY
// (sau VITE_SUPABASE_PUBLISHABLE_KEY) după ce conectezi Supabase.
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ??
  import.meta.env.VITE_SUPABASE_ANON_KEY) as string | undefined;

const supabase = url && key ? createClient(url, key) : null;

window.trimiteInscrierea = async (d) => {
  if (!supabase) {
    console.error("Supabase nu e conectat: înscrierea NU s-a salvat.", d);
    return false; // formularul arată „Nu s-a trimis. Mai încearcă o dată.”
  }
  const { error } = await supabase.from("inscrieri_teodora").insert({
    nume: d.nume,
    telefon: d.telefon,
    email: d.email,
    instagram: d.instagram || null,
    tarif: d.tarif,
    plata: d.plata,
    sursa: d.sursa,
  });
  if (error) {
    console.error(error);
    return false;
  }
  return true;
};
