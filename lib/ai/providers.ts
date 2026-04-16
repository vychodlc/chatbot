import { createOpenAI } from "@ai-sdk/openai";
import { customProvider } from "ai";
import { isTestEnvironment } from "../constants";

const myOpenAI = createOpenAI({
  apiKey: process.env.WANQING_API_KEY,
  baseURL: process.env.WANQING_BASE_URL,
});

export const myProvider = isTestEnvironment
  ? (() => {
      const { chatModel, titleModel } = require("./models.mock");
      return customProvider({
        languageModels: {
          "chat-model": chatModel,
          "title-model": titleModel,
        },
      });
    })()
  : customProvider({
      languageModels: {
        "chat-model": myOpenAI.chat(process.env.WANQING_MODEL_NAME || "ep-default"),
        "title-model": myOpenAI.chat(process.env.WANQING_MODEL_NAME || "ep-default"),
      },
    });

export function getLanguageModel(modelId: string) {
  return myProvider.languageModel("chat-model");
}

export function getTitleModel() {
  return myProvider.languageModel("title-model");
}
