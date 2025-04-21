import { AppState } from '@/types/config';

export function areAllStepsCompleted(state: AppState): boolean {
  return state.steps.every(step => step.completed);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}