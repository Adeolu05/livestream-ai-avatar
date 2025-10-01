export interface AIResponse {
  message: string;
  shouldSpeak: boolean;
  emotion: 'happy' | 'neutral' | 'excited' | 'concerned';
  tokensUsed: number;
}

export class AIService {
  private apiKey: string;
  private model: string;

  constructor(apiKey: string, model: string = 'gpt-3.5-turbo') {
    this.apiKey = apiKey;
    this.model = model;
  }

  async processComment(comment: string, _context?: string): Promise<AIResponse> {
    try {
      // For now, we'll use a simple mock response
      // In production, you would integrate with OpenAI API directly
      const response = this.generateMockResponse(comment);
      
      return {
        message: response.message,
        shouldSpeak: response.shouldSpeak,
        emotion: response.emotion,
        tokensUsed: response.tokensUsed,
      };
    } catch (error) {
      console.error('AI Service Error:', error);
      return {
        message: "I'm having trouble processing that right now. Please try again!",
        shouldSpeak: true,
        emotion: 'neutral',
        tokensUsed: 0,
      };
    }
  }

  private generateMockResponse(comment: string): { message: string; shouldSpeak: boolean; emotion: 'happy' | 'neutral' | 'excited' | 'concerned'; tokensUsed: number } {
    const responses = [
      { message: "That's awesome! Thanks for sharing! 😊", shouldSpeak: true, emotion: 'happy', tokensUsed: 15 },
      { message: "Great point! I totally agree!", shouldSpeak: true, emotion: 'excited', tokensUsed: 12 },
      { message: "Interesting! Tell me more about that.", shouldSpeak: true, emotion: 'neutral', tokensUsed: 18 },
      { message: "Haha, that's hilarious! 😂", shouldSpeak: true, emotion: 'happy', tokensUsed: 10 },
      { message: "I'm not sure about that one...", shouldSpeak: true, emotion: 'concerned', tokensUsed: 14 },
      { message: "Thanks for the support! You're amazing!", shouldSpeak: true, emotion: 'excited', tokensUsed: 16 },
      { message: "Wow, that's really cool!", shouldSpeak: true, emotion: 'excited', tokensUsed: 11 },
      { message: "I love hearing from you all!", shouldSpeak: true, emotion: 'happy', tokensUsed: 13 },
      { message: "That's a great question!", shouldSpeak: true, emotion: 'neutral', tokensUsed: 12 },
      { message: "You guys are the best! 💪", shouldSpeak: true, emotion: 'excited', tokensUsed: 14 },
    ];

    // Simple keyword-based response selection
    const lowerComment = comment.toLowerCase();
    let selectedResponse = responses[Math.floor(Math.random() * responses.length)];

    if (lowerComment.includes('awesome') || lowerComment.includes('amazing') || lowerComment.includes('cool')) {
      selectedResponse = responses[0]; // happy response
    } else if (lowerComment.includes('haha') || lowerComment.includes('lol') || lowerComment.includes('funny')) {
      selectedResponse = responses[3]; // funny response
    } else if (lowerComment.includes('question') || lowerComment.includes('how') || lowerComment.includes('what')) {
      selectedResponse = responses[8]; // question response
    } else if (lowerComment.includes('thanks') || lowerComment.includes('support')) {
      selectedResponse = responses[5]; // thanks response
    }

    return selectedResponse as { message: string; shouldSpeak: boolean; emotion: 'happy' | 'neutral' | 'excited' | 'concerned'; tokensUsed: number };
  }

  async generateWelcomeMessage(): Promise<string> {
    const welcomeMessages = [
      "Hey everyone! Welcome to the stream! 🎉",
      "What's up, stream squad? Ready for some fun?",
      "Hello there! Great to see you all here!",
      "Welcome to the show! Let's make this awesome!",
      "Hey streamers! Thanks for joining us today!",
    ];

    return welcomeMessages[Math.floor(Math.random() * welcomeMessages.length)];
  }

  async generateFarewellMessage(): Promise<string> {
    const farewellMessages = [
      "Thanks for watching! See you next time! 👋",
      "That's a wrap! Thanks for the great chat!",
      "Peace out, stream squad! Catch you later!",
      "Thanks for hanging out! Until next time!",
      "See you all later! Thanks for the awesome time!",
    ];

    return farewellMessages[Math.floor(Math.random() * farewellMessages.length)];
  }
}

// Mock AI service for development/testing
export class MockAIService extends AIService {
  constructor() {
    super('mock-key', 'mock-model');
  }

  async processComment(_comment: string, _context?: string): Promise<AIResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

    const responses = [
      { message: "That's awesome! Thanks for sharing! 😊", shouldSpeak: true, emotion: 'happy' },
      { message: "Great point! I totally agree!", shouldSpeak: true, emotion: 'excited' },
      { message: "Interesting! Tell me more about that.", shouldSpeak: true, emotion: 'neutral' },
      { message: "Haha, that's hilarious! 😂", shouldSpeak: true, emotion: 'happy' },
      { message: "I'm not sure about that one...", shouldSpeak: true, emotion: 'concerned' },
      { message: "Thanks for the support! You're amazing!", shouldSpeak: true, emotion: 'excited' },
    ];

    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    
    return {
      ...randomResponse,
      tokensUsed: Math.floor(Math.random() * 50) + 10,
    } as AIResponse;
  }
}
