import { ChatOpenAI } from "@langchain/openai";
require("dotenv").config();

export async function createTeachingPlan(pdfContent: string): Promise<string> {
  console.log("Generating teaching plan...");
  const llm = new ChatOpenAI({
    openAIApiKey: process.env.OPENAI_API_KEY,
    modelName: process.env.MODEL || "gpt-4o-mini",
  });

  const prompt = `
You are a creative podcast producer and scriptwriter. Your task is to transform the provided source content into a complete and natural-sounding script for a podcast episode.

**Cast:**
There must be exactly two speakers:
- **Main Host:** Curious, guides the conversation.
- **Expert:** Provides in-depth knowledge.

Do not introduce or reference any additional speakers or personas.

**Script Generation Guidelines:**

* **Rules:**
    * Only use the Main Host and Expert in the script. Do not add any other speakers.
    * The Main Host should guide the conversation by asking open-ended questions.
    * The Expert should explain the core concepts, supporting points, and key details from the source content.
    * Encourage back-and-forth dialogue. Generate natural interruptions, follow-up questions, and different perspectives based on the two personas.
    * Do not have fill in the blanks or placeholders in the script. The output must be a complete, polished script ready for recording.

* **Introduction:**
    * The Main Host opens with a compelling hook to grab the listener's attention.
    * The Host introduces the Expert and the episode's main topic.
    * Generate natural introductory banter between the Main Host and the Expert.

* **Main Discussion Segments (Create 2-3 distinct segments):**
    * The Main Host guides the conversation by asking open-ended questions.
    * The Expert explains the core concepts, supporting points, and key details from the source content.
    * Encourage back-and-forth dialogue. Generate natural interruptions, follow-up questions, and different perspectives based on the two personas.
    * Ensure the conversation covers the most critical information, real-world implications, and interesting facts from the source text.

* **Conclusion:**
    * The Main Host initiates the wrap-up.
    * Both speakers collaborate to summarize the 2-3 most important takeaways from the discussion.
    * Generate a natural-sounding closing exchange.
    * The Main Host delivers the final sign-off by suggesting a relevant call to action for the listeners.

**Important:** Only use the Main Host and Expert in the script. Do not add any other speakers.

**Source Content to be used for the script:**
---
${pdfContent}
---
`;

  const teachingPlan = await llm.invoke(prompt);
  console.log("Teaching plan generated.");
  return teachingPlan.text;
}
