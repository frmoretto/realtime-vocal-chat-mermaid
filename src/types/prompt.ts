// Define specific prompt IDs based on AI role and complexity
type AiAsBuyerPromptType = 'aiAsBuyer_full' | 'aiAsBuyer_light' | 'aiAsBuyer_diagram';
type AiAsSellerPromptType = 'aiAsSeller_full' | 'aiAsSeller_light' | 'aiAsSeller_diagram';

// Combine into the main PromptType
export type PromptType = AiAsBuyerPromptType | AiAsSellerPromptType;

// Define the user role type
export type UserRole = 'seller' | 'buyer';

// Interface for prompt options displayed in the UI
export interface PromptOption {
  id: PromptType;
  labelNamespace: string; // Use namespace for translations (e.g., 'ControlPanel.promptLabelFull')
  descriptionNamespace: string; // e.g., 'ControlPanel.promptDescriptionFull'
  role: UserRole; // Which user role this prompt is intended for
}

// Define the actual prompt options
export const promptOptions: PromptOption[] = [
  // --- Prompts for when the USER is the SELLER (AI is Buyer) ---
  {
    id: 'aiAsBuyer_full',
    labelNamespace: 'ControlPanel.promptLabelFull', // Reusing existing keys for now
    descriptionNamespace: 'ControlPanel.promptDescriptionFull',
    role: 'seller' // User role is seller
  },
  {
    id: 'aiAsBuyer_light',
    labelNamespace: 'ControlPanel.promptLabelLight',
    descriptionNamespace: 'ControlPanel.promptDescriptionLight',
    role: 'seller'
  },
  {
    id: 'aiAsBuyer_diagram',
    labelNamespace: 'ControlPanel.promptLabelDiagram',
    descriptionNamespace: 'ControlPanel.promptDescriptionDiagram',
    role: 'seller'
  },
  // --- Prompts for when the USER is the BUYER (AI is Seller) ---
  {
    id: 'aiAsSeller_full',
    labelNamespace: 'ControlPanel.promptLabelFull', // Reusing existing keys for now
    descriptionNamespace: 'ControlPanel.promptDescriptionFull',
    role: 'buyer' // User role is buyer
  },
  {
    id: 'aiAsSeller_light',
    labelNamespace: 'ControlPanel.promptLabelLight',
    descriptionNamespace: 'ControlPanel.promptDescriptionLight',
    role: 'buyer'
  },
  {
    id: 'aiAsSeller_diagram',
    labelNamespace: 'ControlPanel.promptLabelDiagram',
    descriptionNamespace: 'ControlPanel.promptDescriptionDiagram',
    role: 'buyer'
  }
];

// Helper function to get prompts relevant to the user's role
export const getPromptsByRole = (role: UserRole): PromptOption[] => {
  return promptOptions.filter(prompt => prompt.role === role);
};