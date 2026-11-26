// NOVI backend learning stub — no AI provider/API keys configured.
// Cloudflare Workers-compatible handler. Replace fixed reply only after
// provider terms, age restrictions, privacy, and authorization are verified.
export default {
  async fetch(request) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }
    if (request.method !== "POST") {
      return new Response("Method not allowed", {
        status: 405,
        headers: corsHeaders,
      });
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return Response.json({ error: "Invalid JSON" }, { status: 400, headers: corsHeaders });
    }

    if (typeof body?.message !== "string" || !body.message.trim() || body.message.length > 4000) {
      return Response.json({ error: "Message must be 1–4000 characters" }, { status: 400, headers: corsHeaders });
    }

    return Response.json(
      { reply: "NOVI backend received your message. AI is not connected in this starter yet." },
      { headers: corsHeaders }
    );
  },
};
