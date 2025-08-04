import { readFileContent } from "./file-reader";
import { createTeachingPlan } from "./createTeachingPlan";
import { createPodcast } from "./createPodcast";
import { createSsmlPodcast } from "./createSSML";
import * as fs from "fs/promises";
import * as util from "util";

const main = async (filePath: string) => {
  try {
    const textContent = await readFileContent(filePath);
    const teachingPlan = await createTeachingPlan(textContent);
    const ssml = await createSsmlPodcast(teachingPlan);
    console.log({ ssml });
    const audioBuffer = await createPodcast(ssml);

    // write the audioBuffer to a file or process it further
    const writeFile = util.promisify(fs.writeFile);
    const fileTitle = filePath
      .split("/")
      .pop()
      ?.replace(/\.[^/.]+$/, "");
    await writeFile(`podcast/${fileTitle}.mp3`, audioBuffer, "binary");
  } catch (error) {
    console.error("Error generating teaching plan:", error);
  }
};

main("data/2025-07-24 Conversation with Dr. Daphne Koller.pdf").catch(
  console.error
);
