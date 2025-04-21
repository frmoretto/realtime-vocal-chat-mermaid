function areAllStepsCompleted(steps) {
  return steps && steps.every(step => step.completed);
}

function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

module.exports = {
  areAllStepsCompleted,
  formatPrice
};