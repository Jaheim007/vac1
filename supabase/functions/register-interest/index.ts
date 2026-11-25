import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { registrationSchema } from "./schema.ts";

const reply = (status: number, body: Record<string, unknown>) => new Response(JSON.stringify(body), {
  status, headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "no-store" },
});

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (request.method !== "POST") return reply(405, { error: "Méthode non autorisée." });
  if (Number(request.headers.get("content-length")) > 8192) return reply(413, { error: "Demande trop volumineuse." });

  try {
    const raw = await request.text();
    if (raw.length > 8192) return reply(413, { error: "Demande trop volumineuse." });
    let body: unknown;
    try { body = JSON.parse(raw); } catch { return reply(400, { error: "Demande non valide." }); }
    const parsed = registrationSchema.safeParse(body);
    if (!parsed.success) return reply(400, { error: "Vérifiez les informations du formulaire.", fields: parsed.error.flatten().fieldErrors });

    const url = Deno.env.get("SUPABASE_URL");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !serviceKey) return reply(503, { error: "Les inscriptions sont momentanément indisponibles. Réessayez plus tard." });
    const database = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
    // Public lead capture: no account required, no contact data returned to visitors.
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("cf-connecting-ip") || "unknown";
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${serviceKey}:${ip}`));
    const abuseKey = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
    const { data: previous, error: lookupError } = await database.from("registration_requests")
      .select("id,abuse_key").eq("submission_token", parsed.data.submission_token).maybeSingle();
    if (lookupError) return reply(503, { error: "Votre demande n'a pas pu être enregistrée. Réessayez." });
    if (previous?.abuse_key === abuseKey) return reply(200, { success: true, reference: previous.id });
    if (previous) return reply(409, { error: "Veuillez actualiser la page avant de réessayer." });

    const hourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count, error: rateError } = await database.from("registration_requests")
      .select("id", { count: "exact", head: true }).eq("abuse_key", abuseKey).gte("created_at", hourAgo);
    if (rateError) return reply(503, { error: "Les inscriptions sont momentanément indisponibles." });
    if ((count ?? 0) >= 5) return reply(429, { error: "Plusieurs demandes ont déjà été envoyées. Réessayez dans une heure." });

    const { website: _website, ...validated } = parsed.data;
    const { data: saved, error } = await database.from("registration_requests").insert({
      ...validated, participant_age: validated.participant_age ?? null,
      guardian_phone: validated.guardian_phone || null,
      guardian_whatsapp: validated.guardian_whatsapp || null, abuse_key: abuseKey,
    }).select("id").single();
    if (error || !saved) return reply(503, { error: "Votre demande n'a pas pu être enregistrée. Réessayez." });
    return reply(201, { success: true, reference: saved.id });
  } catch {
    return reply(500, { error: "Une erreur est survenue. Réessayez dans quelques instants." });
  }
});