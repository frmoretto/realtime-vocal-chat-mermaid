# Real-time Speech-to-Speech Chat (Next.js Version)

A modern Next.js implementation of the real-time Speech-to-Speech chat application using OpenAI's API.

## Features

- Real-time Speech-to-Speech conversation
- WebRTC-based audio streaming
- Modern React components with TypeScript
- Tailwind CSS styling
- Error handling and status tracking
- Cost and token monitoring

## Prerequisites

- Node.js 18+ and npm
- OpenAI API key
- Modern web browser with WebRTC support
- Microphone access

## Setup

1. Clone the repository:
```bash
git clone https://github.com/your-username/realtime-vocal-chat-next.git
cd realtime-vocal-chat-next
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file with your OpenAI API key:
```
NEXT_PUBLIC_OPENAI_API_KEY=your_api_key_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

- `/src/app` - Next.js app router pages
- `/src/components` - React components
- `/src/contexts` - React context providers
- `/src/hooks` - Custom React hooks
- `/src/types` - TypeScript type definitions
- `/src/config` - Application configuration

## Main Components

- `ControlPanel` - Audio controls and interaction buttons
- `ChatMessages` - Display messages and errors
- `StatusBar` - Show application status and metrics
- `ClientProvider` - Client-side context wrapper

## Key Features

- Real-time voice communication
- Direct speech-to-speech transformation
- Session management
- Error tracking
- Cost monitoring
- Audio feedback prevention

## Technical Details

- Built with Next.js and TypeScript
- Uses WebRTC for real-time communication
- OpenAI API integration
- Tailwind CSS for styling
- React Context for state management

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Environment Variables

Required environment variables in `.env.local`:

```
NEXT_PUBLIC_OPENAI_API_KEY=your_api_key_here
```

## Browser Support

- Chrome (recommended)
- Firefox
- Edge
- Safari (limited support)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License
