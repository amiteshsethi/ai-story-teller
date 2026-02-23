export async function POST(request: Request) {
  const headers = { "Content-Type": "application/json" };

  try {
    const { seed } = (await request.json()) as { seed: string };
    if (!seed?.trim) {
      return new Response(JSON.stringify({ error: "Seed is required" }), { status: 400, headers });
    }

    const apiKey = process.env.GOOGLE_GENAI_API_KEY;
    if (!apiKey) {
      return new Response(JSON.stringify({ error: "API key is missing" }), { status: 500, headers });
    }
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to generate story" }), { status: 500, headers });
  }
}
