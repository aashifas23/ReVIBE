import * as mobilenet from "@tensorflow-models/mobilenet";
import "@tensorflow/tfjs";

let model: mobilenet.MobileNet | null = null;

export async function classifyImage(image: HTMLImageElement) {
  if (!model) {
    model = await mobilenet.load();
  }

  const predictions = await model.classify(image);

  return predictions;
}