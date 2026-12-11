
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-doctor-email, x-doctor-password",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const doctors: Record<string, string> = {
  "rajesh@swasthlink.demo": "DOCTOR_RAJESH_PASSWORD",
  "sneha@swasthlink.demo": "DOCTOR_SNEHA_PASSWORD",
  "arun@swasthlink.demo": "DOCTOR_ARUN_PASSWORD",
  "meera@swasthlink.demo": "DOCTOR_MEERA_PASSWORD",
};

const doctorNames: Record<string, string> = {
  "rajesh@swasthlink.demo": "Dr. Rajesh Kumar",
  "sneha@swasthlink.demo": "Dr. Sneha Desai",
  "arun@swasthlink.demo": "Dr. Arun Singh",
  "meera@swasthlink.demo": "Dr. Meera Shah",
};

const cors = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return cors({ error: "Method not allowed" }, 405);
  }

  try {
    const email = req.headers.get("x-doctor-email")?.toLowerCase().trim();
    const password = req.headers.get("x-doctor-password");

    if (!email || !password || !doctors[email]) {
      return cors({ error: "Invalid doctor credentials" }, 401);
    }

    const expectedPassword = Deno.env.get(doctors[email]);

    if (!expectedPassword || password !== expectedPassword) {
      return cors({ error: "Invalid doctor credentials" }, 401);
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
      { auth: { persistSession: false } }
    );

    const doctorName = doctorNames[email];
    const body = await req.json();

    if (body.action === "list") {
      const { data, error } = await supabase
        .from("appointments")
        .select("*")
        .eq("doctor_name", doctorName)
        .order("created_at", { ascending: false });

      if (error) throw error;

      return cors({ appointments: data });
    }

    if (body.action === "update") {
      const { appointmentId, status } = body;

      if (
        !appointmentId ||
        !["accepted", "rejected", "completed"].includes(status)
      ) {
        return cors({ error: "Invalid appointment update" }, 400);
      }

      const { data, error } = await supabase
        .from("appointments")
        .update({ status, updated_at: new Date().toISOString() })
        .eq("id", appointmentId)
        .eq("doctor_name", doctorName)
        .select()
        .maybeSingle();

      if (error) throw error;
      if (!data) return cors({ error: "Appointment not found" }, 404);

      return cors({ appointment: data });
    }

    return cors({ error: "Unknown action" }, 400);
  } catch (error) {
    console.error("Doctor appointments function error:", error);
    return cors({ error: "Unable to process appointment request" }, 500);
  }
});
