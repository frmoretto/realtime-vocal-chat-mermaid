// AI as Buyer Prompts (for User as Seller)
// import { aiAsBuyerFullPrompt } from './ai_as_buyer/full'; // Removed
// import { aiAsBuyerLightPrompt } from './ai_as_buyer/light'; // Removed
import { aiAsBuyerDiagramPrompt } from './ai_as_buyer/diagram';

// AI as Seller Prompts (for User as Buyer)
// import { aiAsSellerFullPrompt } from './ai_as_seller/full'; // Removed
// import { aiAsSellerLightPrompt } from './ai_as_seller/light'; // Removed
import { aiAsSellerDiagramPrompt } from './ai_as_seller/diagram';

// Type definition
import { PromptType } from '@/types/prompt';

// Export remaining prompt contents
export {
  // aiAsBuyerFullPrompt, // Removed
  // aiAsBuyerLightPrompt, // Removed
  aiAsBuyerDiagramPrompt,
  // aiAsSellerFullPrompt, // Removed
  // aiAsSellerLightPrompt, // Removed
  aiAsSellerDiagramPrompt
};

// Function to get the correct prompt content based on the ID
export const getPromptContent = (promptType: PromptType): string => {
  switch (promptType) {
    // User is SELLER -> AI is BUYER
    // case 'aiAsBuyer_full': // Removed
    //   return aiAsBuyerFullPrompt;
    // case 'aiAsBuyer_light': // Removed
    //   return aiAsBuyerLightPrompt;
    case 'aiAsBuyer_diagram':
      return aiAsBuyerDiagramPrompt;

    // User is BUYER -> AI is SELLER
    // case 'aiAsSeller_full': // Removed
    //   return aiAsSellerFullPrompt;
    // case 'aiAsSeller_light': // Removed
    //   return aiAsSellerLightPrompt;
    case 'aiAsSeller_diagram':
      return aiAsSellerDiagramPrompt;

    // Fallback
    default:
      console.warn(`Unknown or unsupported prompt type: ${promptType}, returning default AI as Buyer Diagram prompt.`);
      // Defaulting to AI playing the Buyer role (diagram) for Seller training
      return aiAsBuyerDiagramPrompt; // Updated default
  }
};