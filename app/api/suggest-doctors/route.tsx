import { openai } from "@/config/OpenAIModel";
import { AIDoctorAgents } from "@/shared/list";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { notes } = await req.json();

  try {
    const completion = await openai.chat.completions.create({
      model: "google/gemini-3-pro-image-preview",  // use a stable model
      messages: [
        {
          role: "system",
          content: `
You are an AI doctor recommendation system.
Return STRICT JSON ONLY — no explanations, no extra text.

Here is the doctor list:
${JSON.stringify(AIDoctorAgents)}

Return JSON in this format:
{
  "suggestedDoctors": [
      { "id": number, "name": string, "speciality": string, "description": string }
  ]
}
`
        },
        {
          role: "user",
          content: `User symptoms: ${notes}\nSuggest doctors based ONLY on symptoms.`
        }
      ]
    });

    let message = completion.choices[0].message?.content || "";

    console.log("RAW MODEL OUTPUT >>>", message);

    // FORCE extract JSON correctly
    const jsonString = message.match(/\{[\s\S]*\}/)?.[0];

    if (!jsonString) {
      console.log("NO JSON FOUND.");
      return NextResponse.json({ suggestedDoctors: [] });
    }

    const jsonResp = JSON.parse(jsonString);

    return NextResponse.json(jsonResp);

  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ suggestedDoctors: [] });
  }
}





