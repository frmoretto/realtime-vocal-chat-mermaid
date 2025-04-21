// Define available prompt IDs
export type PromptType = 'aiAsSeller_diagram';

// Define the user role type
export type UserRole = 'buyer';

// Interface for prompt options displayed in the UI
export interface PromptOption {
  id: PromptType;
  labelNamespace: string;
  descriptionNamespace: string;
  role: UserRole;
}

// Define the actual prompt options
export const promptOptions: PromptOption[] = [
  {
    id: 'aiAsSeller_diagram',
    labelNamespace: 'ControlPanel.promptLabelDiagram',
    descriptionNamespace: 'ControlPanel.promptDescriptionDiagram',
    role: 'buyer'
  }
];

// Helper function to get prompts relevant to the user's role
export const getPromptsByRole = (role: UserRole): PromptOption[] => {
  return promptOptions;
};