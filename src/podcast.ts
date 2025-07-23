import { TextToSpeechClient } from "@google-cloud/text-to-speech";
import * as fs from "fs";
import * as util from "util";
import * as protos from "@google-cloud/text-to-speech/build/protos/protos";

// Load environment variables from .env file
require("dotenv").config();

async function main() {
  // Creates a client
  const client = new TextToSpeechClient();

  // The SSML text to synthesize - Using US English Neural2 voices for Singapore context
  const ssml = `
    <speak>
        <voice name="en-US-Neural2-C">Welcome to the Tech Talk podcast! I'm your host, Alex.</voice>
        <voice name="en-US-Neural2-A">And I'm Jordan. It's great to be here. Today, we're discussing the future of AI.</voice>
        <voice name="en-US-Neural2-C">That's right. The landscape is evolving so quickly. What are your initial thoughts, Jordan?</voice>
        <voice name="en-US-Neural2-A">My main thought is that accessibility is key. These tools are becoming easier for everyone to use.</voice>
    </speak>
  `;

  // Construct the request object with types
  const request: protos.google.cloud.texttospeech.v1.ISynthesizeSpeechRequest =
    {
      input: { ssml: ssml },
      // Only specify languageCode, do not specify name or ssmlGender
      voice: { languageCode: "en-US", name: "en-US-Neural2-C" },
      audioConfig: { audioEncoding: "MP3" },
    };

  // Performs the text-to-speech request
  const [response] = await client.synthesizeSpeech(request);

  // Write the binary audio content to a file
  const writeFile = util.promisify(fs.writeFile);
  if (response.audioContent) {
    await writeFile("podcast_output.mp3", response.audioContent, "binary");
    console.log("🎙️ Audio content written to file: podcast_output.mp3");
  } else {
    console.error("ERROR: No audio content received.");
  }
}

main().catch(console.error);
