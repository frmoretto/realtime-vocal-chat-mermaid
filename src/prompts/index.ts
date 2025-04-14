// AI as Buyer Prompts (for User as Seller)
import { aiAsBuyerFullPrompt } from './ai_as_buyer/full';
import { aiAsBuyerLightPrompt } from './ai_as_buyer/light';
import { aiAsBuyerDiagramPrompt } from './ai_as_buyer/diagram';

// AI as Seller Prompts (for User as Buyer)
import { aiAsSellerFullPrompt } from './ai_as_seller/full';
import { aiAsSellerLightPrompt } from './ai_as_seller/light';
import { aiAsSellerDiagramPrompt } from './ai_as_seller/diagram';

// Type definition
import { PromptType } from '@/types/prompt';

// Export all prompt contents (optional, but can be useful)
export {
  aiAsBuyerFullPrompt,
  aiAsBuyerLightPrompt,
  aiAsBuyerDiagramPrompt,
  aiAsSellerFullPrompt,
  aiAsSellerLightPrompt,
  aiAsSellerDiagramPrompt
};

// Function to get the correct prompt content based on the ID
export const getPromptContent = (promptType: PromptType): string => {
  switch (promptType) {
    // User is SELLER -> AI is BUYER
    case 'aiAsBuyer_full':
      return aiAsBuyerFullPrompt;
    case 'aiAsBuyer_light':
      return aiAsBuyerLightPrompt;
    case 'aiAsBuyer_diagram':
      return aiAsBuyerDiagramPrompt;

    // User is BUYER -> AI is SELLER
    case 'aiAsSeller_full':
      return aiAsSellerFullPrompt;
    case 'aiAsSeller_light':
      return aiAsSellerLightPrompt;
    case 'aiAsSeller_diagram':
      return aiAsSellerDiagramPrompt;

    // Fallback
    default:
      console.warn(`Unknown prompt type: ${promptType}, returning default AI as Buyer prompt.`);
      // Defaulting to AI playing the Buyer role for Seller training
      return aiAsBuyerFullPrompt;
  }
};