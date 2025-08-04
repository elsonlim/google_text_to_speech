import { TextToSpeechClient } from "@google-cloud/text-to-speech";
import * as protos from "@google-cloud/text-to-speech/build/protos/protos";

require("dotenv").config();

export async function createPodcast(inputText: string): Promise<Buffer> {
  const client = new TextToSpeechClient();

  const fullSsml = inputText;

  // Split the SSML into manageable chunks (Google TTS limit: ~5000 chars per request)
  function splitSsml(ssml: string, maxLength: number): string[] {
    const voiceRegex = /<voice name="[^"]+">[\s\S]*?<\/voice>/g;
    const matches = ssml.match(voiceRegex);

    if (!matches) return [ssml];

    const chunks: string[] = [];
    let currentChunk = "<speak>";
    for (const match of matches) {
      if (currentChunk.length + match.length + "</speak>".length > maxLength) {
        currentChunk += "</speak>";
        chunks.push(currentChunk);
        currentChunk = "<speak>";
      }
      currentChunk += match;
    }
    if (currentChunk !== "<speak>") {
      currentChunk += "</speak>";
      chunks.push(currentChunk);
    }
    return chunks;
  }

  // Ensure the SSML is within the length limit
  const maxSsmlLength = 4950;
  const ssmlParts = splitSsml(fullSsml, maxSsmlLength);

  // Synthesize each chunk and concatenate the audio
  const audioBuffers: Buffer[] = [];
  for (let i = 0; i < ssmlParts.length; i++) {
    const request: protos.google.cloud.texttospeech.v1.ISynthesizeSpeechRequest =
      {
        input: { ssml: ssmlParts[i] },
        voice: { languageCode: "en-US", name: "en-US-Studio-M" }, // Use a supported Neural2 voice
        audioConfig: { audioEncoding: "MP3" },
      };
    const [response] = await client.synthesizeSpeech(request);
    if (response.audioContent) {
      audioBuffers.push(Buffer.from(response.audioContent as Uint8Array));
      console.log(`Chunk ${i + 1}/${ssmlParts.length} synthesized.`);
    } else {
      console.error(`ERROR: No audio content received for chunk ${i + 1}.`);
    }
  }

  // Concatenate all audio buffers and write to file
  const finalAudio = Buffer.concat(audioBuffers);
  return finalAudio;
}
