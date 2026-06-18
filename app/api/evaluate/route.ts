
import { groq } from "@/lib/groq";
import { STARTUP_VALIDATOR_PROMPT } from "@/lib/prompts";

export async function POST(req: Request) {
  try {
    const { idea } = await req.json();

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: STARTUP_VALIDATOR_PROMPT,
        },
        {
          role: "user",
          content: idea,
        },
      ],
    });

    const result = JSON.parse(
      completion.choices[0].message.content || "{}"
    );

    return Response.json(result);
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Failed to evaluate idea" },
      { status: 500 }
    );
  }
}

