import { ChatOpenAI } from "@langchain/openai";
require("dotenv").config();

export async function createSsmlPodcast(text_input: string): Promise<string> {
  console.log("Generating SSML Podcast...");
  const llm = new ChatOpenAI({
    openAIApiKey: process.env.OPENAI_API_KEY,
    modelName: process.env.MODEL || "gpt-4o-mini",
  });

  // randomly assign voices to the speakers voiceA and voiceB
  const voices = ["en-US-Studio-O", "en-US-Studio-Q"];
  const randomVoiceIndex = Math.floor(Math.random() * voices.length);
  const voiceA = voices[randomVoiceIndex];
  voices.splice(randomVoiceIndex, 1); // remove the selected voice
  const voiceB = voices[0]; // the remaining voice

  const prompt = `
You are an expert script-to-SSML converter. Your task is to transform the provided podcast script into a single, clean SSML string.

Follow these rules strictly:

The entire output must be a single string, starting with <speak> and ending with </speak>.

Remove Any additional formatting, comments, or explanations. 

The output must be pure SSML starting with <speak> and ending with </speak>.

Each piece of dialogue must be enclosed in its own <voice> tag.

Identify the speakers based on their roles in the script (e.g., "Main Host," "Expert").

Assign voices sequentially based on their first appearance:

The first speaker ("Main Host") must use voiceA (e.g., <voice name="${voiceA}">...</voice>).

The second speaker ("Expert") must use voiceB (e.g., <voice name="${voiceB}">...</voice>).

Remove all metadata, section headers, and speaker labels from the final output. The text inside the <voice> tags should only contain the dialogue. For example, **Main Host:** Hello should become Hello.

Do not add any extra commentary, explanations, or formatting. The output must be only the SSML string itself.

Input Script to Convert:

${text_input}
`;

  const teachingPlan = await llm.invoke(prompt);
  console.log("Podcast SSML generated.");
  return teachingPlan.text;
}
