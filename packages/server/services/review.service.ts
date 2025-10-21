import { type Review } from "../generated/prisma";
import { llmClient } from "../llm/client";
import { reviewRepository } from "../repositories/review.repository";

export const reviewService = {
   async getReviews(productId: number): Promise<Review[]> {
      return reviewRepository.getReviews(productId);
   },

   async summarizeReviews(productId: number): Promise<string> {
      const reviews = await reviewRepository.getReviews(productId, 10);
      const joinedReviews = reviews
         .map((review) => review.content)
         .join("\n\n");

      const prompt = `Summarize the following customer reviews into a short paragraph highlighting key themes, both positive and negative: \n\n
              ${joinedReviews}`;

      const response = await llmClient.generateText({
         model: "gpt-4.1",
         prompt: prompt,
         temperature: 0.2,
         maxTokens: 500,
      });

      return response.text;
   },
};
