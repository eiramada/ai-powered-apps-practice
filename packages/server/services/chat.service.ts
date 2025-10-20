import fs from "fs";
import OpenAI from "openai";
import path from "path";
import template from "../prompts/chatbot.txt";
import { conversationRepository } from "../repositories/conversation.repository";

//Implementation detail
const client = new OpenAI({
   apiKey: process.env.OPENAI_API_KEY,
});

const parkinfo = fs.readFileSync(
   path.join(__dirname, "../prompts/WonderWorld.md"),
   "utf-8"
);
const instructions = template.replace("{{parkInfo}}", parkinfo);

// //Leaky abstraction because it exposes OpenAI types (response.output_text)
// export const chatService = {
//    async sendMessage(prompt: string, conversationId: string) {
//       const response = await client.responses.create({
//          model: "gpt-4o-mini",
//          input: prompt,
//          temperature: 0.2,
//          max_output_tokens: 100,
//          previous_response_id:
//             conversationRepository.getLastResponseId(conversationId),
//       });

//       conversationRepository.setLastResponseId(conversationId, response.id);
//       return response;
//    },
// };
type ChatResponse = {
   id: string;
   message: string;
};
export const chatService = {
   async sendMessage(
      prompt: string,
      conversationId: string
   ): Promise<ChatResponse> {
      const response = await client.responses.create({
         model: "gpt-4o-mini",
         instructions: instructions,
         input: prompt,
         temperature: 0.2,
         max_output_tokens: 200,
         previous_response_id:
            conversationRepository.getLastResponseId(conversationId),
      });

      conversationRepository.setLastResponseId(conversationId, response.id);
      return {
         id: response.id,
         message: response.output_text,
      };
   },
};
