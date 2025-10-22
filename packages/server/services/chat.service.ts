import fs from "fs";
import path from "path";
import { llmClient } from "../llm/client";
import template from "../llm/prompts/chatbot.txt";
import { conversationRepository } from "../repositories/conversation.repository";

const parkinfo = fs.readFileSync(
   path.join(__dirname, "..", "llm", "prompts", "WonderWorld.md"),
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
      const response = await llmClient.generateText({
         model: "gpt-4o-mini",
         instructions,
         prompt,
         temperature: 0.2,
         maxTokens: 200,
         previousResponseId:
            conversationRepository.getLastResponseId(conversationId),
      });

      conversationRepository.setLastResponseId(conversationId, response.id);
      return {
         id: response.id,
         message: response.text,
      };
   },
};
