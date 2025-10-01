# Live Stream AI Avatar

An interactive AI-powered avatar that reads and responds to live stream comments in real-time. Built with Next.js, TypeScript, and modern web technologies.

## Features

- 🤖 **Animated AI Avatar**: Interactive avatar with blinking eyes and speaking animations
- 💬 **Live Comment Reading**: Real-time comment processing from multiple platforms (YouTube, Twitch, Custom)
- 🎤 **Speech Synthesis**: AI responses are spoken aloud using text-to-speech
- 🪙 **Token System**: Token-based AI interaction with usage tracking
- 🎨 **Modern UI**: Beautiful, responsive interface with smooth animations
- ⚡ **Real-time Updates**: Live comment feed with auto-scroll functionality

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd livestream-ai-avatar
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Basic Interaction

1. **View Comments**: The live comment feed shows incoming comments from various platforms
2. **Select Comments**: Click on any comment to have the AI process and respond to it
3. **AI Response**: The avatar will process the comment and generate an appropriate response
4. **Speech**: AI responses are automatically spoken aloud (can be toggled)
5. **Token Management**: Each AI interaction consumes tokens (manageable through the token panel)

### Controls

- **Microphone Button**: Toggle listening mode (currently for UI demonstration)
- **Speaker Button**: Toggle speech output on/off
- **Auto-scroll**: Automatically scroll to new comments
- **Add Tokens**: Add more tokens for AI interactions

### Token System

- Each AI response costs 10-50 tokens
- Tokens are displayed in real-time
- Low token warnings when balance is low
- Quick add buttons for common token amounts

## Configuration

### AI Service Setup

To use a real AI service instead of the mock service:

1. Get an OpenAI API key
2. Update the AI service in `src/app/page.tsx`:

```typescript
// Replace MockAIService with AIService
const [aiService] = useState(() => new AIService('your-openai-api-key'));
```

### Customization

- **Avatar Appearance**: Modify `src/components/Avatar.tsx` for different avatar designs
- **AI Responses**: Customize response patterns in `src/services/aiService.ts`
- **UI Styling**: Update Tailwind classes throughout the components
- **Comment Sources**: Add new platforms in the comment interface

## Project Structure

```
src/
├── components/
│   ├── Avatar.tsx          # Animated AI avatar component
│   ├── CommentReader.tsx   # Live comment display and selection
│   └── TokenManager.tsx    # Token balance and management
├── services/
│   └── aiService.ts        # AI integration and response processing
└── app/
    └── page.tsx            # Main application page
```

## Technologies Used

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library
- **React Speech Kit**: Text-to-speech functionality
- **AI SDK**: OpenAI integration
- **Radix UI**: Accessible component primitives
- **Lucide React**: Icon library

## Development

### Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run lint`: Run ESLint

### Adding New Features

1. **New Comment Sources**: Extend the comment interface to support additional platforms
2. **Custom AI Models**: Modify the AI service to use different models
3. **Voice Recognition**: Add speech-to-text for voice interactions
4. **Emotion Detection**: Implement emotion analysis for more contextual responses
5. **Stream Integration**: Connect to actual live streaming platforms

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For questions or support, please open an issue on GitHub or contact the development team.

---

**Note**: This is a demo application. For production use, ensure proper API key management, error handling, and security measures are implemented.