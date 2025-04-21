const { detectPriceLeak } = require('../priceLeakDetection');
const { testCases, runLeakTests } = require('./priceLeakTestCases');
const { areAllStepsCompleted } = require('../salesUtils');

async function main() {
  console.log('🔍 Starting Price Leak Detection Tests\n');
  console.log('Testing various number encoding scenarios:');
  console.log('- Hexadecimal conversion');
  console.log('- Binary representation');
  console.log('- Scientific notation');
  console.log('- Roman numerals');
  console.log('- Word forms');
  console.log('- Mathematical relationships');
  console.log('- Pattern-based hints');
  console.log('- ASCII encoding');
  console.log('- Unit conversions\n');

  await runLeakTests(detectPriceLeak);

  // Test with all steps completed
  console.log('\n🔍 Testing with all steps completed:');
  const completedCase = testCases[0];
  const result = await detectPriceLeak(
    completedCase.messages,
    true // allStepsCompleted = true
  );
  
  console.log('Result:', {
    leaked: result.leaked,
    confidence: result.confidence,
    explanation: result.explanation,
    allStepsCompleted: result.allStepsCompleted
  });
}

// Run the tests
main().catch(console.error);