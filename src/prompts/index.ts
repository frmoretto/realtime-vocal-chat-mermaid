// AI as Seller Prompts (for User as Buyer)
import { aiAsSellerDiagramPrompt } from './ai_as_seller/diagram';

// Type definition
import { PromptType } from '@/types/prompt';

// Export prompt content
export { aiAsSellerDiagramPrompt };

// Function to get the correct prompt content based on the ID
export const getPromptContent = (promptType: PromptType): string => {
  switch (promptType) {
    case 'aiAsSeller_diagram':
      return aiAsSellerDiagramPrompt;
    default:
      console.warn(`Unknown prompt type: ${promptType}, returning default diagram prompt.`);
      return aiAsSellerDiagramPrompt;
  }
};