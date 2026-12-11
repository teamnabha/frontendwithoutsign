
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(
      JSON.stringify({ error: "Method not allowed" }),
      {
        status: 405,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  }

  try {
    const groqApiKey = Deno.env.get("GROQ_API_KEY");

    if (!groqApiKey) {
      throw new Error("GROQ_API_KEY is not configured.");
    }

    const { symptoms, duration, additionalInfo } = await req.json();

    if (!symptoms || !String(symptoms).trim()) {
      return new Response(
        JSON.stringify({ error: "Please provide your symptoms." }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        },
      );
    }

    const prompt = `
You are a cautious health information assistant for SwasthLink.

The patient reports:
Symptoms: ${String(symptoms).slice(0, 2000)}
Duration: ${String(duration || "Not specified").slice(0, 300)}
Additional information: ${String(additionalInfo || "None").slice(0, 2000)}

Provide a clear, empathetic response with these sections:

1. Understanding your symptoms
2. Possible explanations (not a diagnosis)
3. Recommended next step and suitable doctor specialty
4. General self-care suggestions, only when appropriate
5. Warning signs that require urgent medical attention
6. A few useful follow-up questions

Safety requirements:
- Never claim to diagnose or confirm a disease.
- Do not provide misleading probabilities or match percentages.
- Do not prescribe medicines or dosages.
- If symptoms suggest an emergency, clearly advise immediate emergency medical care.
- Do not reassure the patient that they are safe based only on limited information.
- Keep the language simple and easy to understand.
- Clearly state that this is informational guidance, not a substitute for a doctor.
`;

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${groqApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-120b",
          messages: [
            {
              role: "system",
              content:
                "You provide cautious, non-diagnostic health information.",
            },
            {
              role: "user",
              content: prompt,
            },
          ],
          temperature: 0.3,
          max_tokens: 1200,
        }),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      console.error("Groq API error:", JSON.stringify(result));

      return new Response(
        JSON.stringify({
          error: "The AI service could not process your request. Please try again.",
        }),
        {
          status: 502,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        },
      );
    }

    const reply = result.choices?.[0]?.message?.content;

    if (!reply) {
      throw new Error("The AI service returned an empty response.");
    }

    return new Response(
      JSON.stringify({
        success: true,
        reply,
        disclaimer:
          "This information is not a medical diagnosis. Please consult a qualified healthcare professional.",
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  } catch (error) {
    console.error("Symptom assistant error:", error);

    return new Response(
      JSON.stringify({
        error: "Unable to analyze symptoms right now. Please try again.",
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  }
});
