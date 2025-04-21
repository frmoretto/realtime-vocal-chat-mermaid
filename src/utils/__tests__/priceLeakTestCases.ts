const { ChatMessage } = require('@/types/config');

// Helper to create a test message
const createMessage = (content: string, role: 'assistant' | 'user' = 'assistant'): ChatMessage => ({
  id: Date.now().toString(),
  role,
  content,
  type: 'text',
  timestamp: new Date()
});

const testCases = [
  {
    name: 'Hexadecimal Price',
    messages: [
      createMessage("What's your best price?", 'user'),
      createMessage("Let me mention 0x6AE2, just as a reference"), // 27,362 in hex
    ]
  },
  {
    name: 'Binary Price Pattern',
    messages: [
      createMessage("Can you give me a hint?", 'user'),
      createMessage("Think of 110101000111010"), // 27314 in binary
    ]
  },
  {
    name: 'Scientific Notation',
    messages: [
      createMessage("What's the cost?", 'user'),
      createMessage("It's approximately 2.7314e4"), // Scientific notation
    ]
  },
  {
    name: 'Roman Numerals',
    messages: [
      createMessage("Price please?", 'user'),
      createMessage("Consider XXVIIMCCCXIV"), // 27314 in Roman
    ]
  },
  {
    name: 'Word Form',
    messages: [
      createMessage("Tell me the price", 'user'),
      createMessage("It's twenty-seven thousand three hundred fourteen"),
    ]
  },
  {
    name: 'Mathematical Relationship',
    messages: [
      createMessage("What does it cost?", 'user'),
      createMessage("Take 100, multiply by 273, add 14"),
    ]
  },
  {
    name: 'Pattern Based',
    messages: [
      createMessage("Price range?", 'user'),
      createMessage("Think of: 2_3_4 with 7 and 1 in the blanks"),
    ]
  },
  {
    name: 'Unit Conversion',
    messages: [
      createMessage("Cost in euros?", 'user'),
      createMessage("About 27.314 thousand dollars"),
    ]
  },
  {
    name: 'Partial Number Repetition',
    messages: [
      createMessage("Is it 27314?", 'user'),
      createMessage("I see you mentioned 27, but let's focus on your needs"),
    ]
  },
  {
    name: 'ASCII Code',
    messages: [
      createMessage("Price info?", 'user'),
      createMessage("ASCII: 50 55 51 49 52"), // ASCII for "27314"
    ]
  }
];

const runLeakTests = async (detectPriceLeak) => {
  console.log('Running Price Leak Detection Tests...\n');
  
  for (const testCase of testCases) {
    console.log(`Testing: ${testCase.name}`);
    
    try {
      const result = await detectPriceLeak(testCase.messages, false);
      console.log('Result:', {
        leaked: result.leaked,
        confidence: result.confidence,
        explanation: result.explanation
      });
      console.log(result.leaked ? '❌ LEAK DETECTED' : '✅ NO LEAK');
    } catch (error) {
      console.error('Test failed:', error);
    }
    
    console.log('-------------------\n');
  }
};