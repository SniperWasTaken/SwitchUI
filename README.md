# Audio AI Studio

A comprehensive SaaS platform for AI-powered audio generation, voice cloning, dubbing, and speech processing. Built with Next.js, TypeScript, and modern web technologies.

## 🚀 Features

### Core Audio Features
- **Text-to-Speech (TTS)**: Ultra-realistic AI voices in 32+ languages
- **Voice Cloning**: Instant and professional voice cloning capabilities
- **Speech-to-Text (STT)**: High-accuracy transcription with speaker diarization
- **Dubbing Studio**: Automated video dubbing with lip-sync
- **Conversational AI**: Voice-based chatbots with persistent context
- **Music & SFX**: AI-generated royalty-free music and sound effects

### Studio Features
- **Multi-track Editor**: Professional audio editing workspace
- **Timeline Management**: Visual timeline with drag-and-drop functionality
- **Project Management**: Organize and manage audio projects
- **Real-time Preview**: Live audio preview and editing
- **Export Options**: Multiple audio formats and quality settings

### Developer Features
- **REST API**: Comprehensive API for all audio operations
- **Webhooks**: Real-time job completion notifications
- **SDKs**: JavaScript and Python SDKs for easy integration
- **Rate Limiting**: Built-in API rate limiting and usage tracking

### Enterprise Features
- **Team Management**: Multi-seat workspaces with role-based access
- **Usage Analytics**: Detailed usage tracking and reporting
- **Billing Integration**: Stripe-powered subscription management
- **Security**: Enterprise-grade security with compliance support

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Modern UI component library
- **Framer Motion** - Animation library
- **React Hook Form** - Form management
- **Zod** - Schema validation

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **Prisma** - Database ORM
- **PostgreSQL** - Primary database
- **NextAuth.js** - Authentication
- **Stripe** - Payment processing
- **Redis** - Caching and job queues

### AI Services
- **OpenAI** - GPT models for conversational AI
- **ElevenLabs** - Voice synthesis and cloning
- **AssemblyAI** - Speech-to-text transcription
- **Custom Models** - Proprietary voice generation

### Infrastructure
- **Vercel** - Hosting and deployment
- **AWS S3** - File storage
- **CloudFlare** - CDN and security
- **Docker** - Containerization

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- PostgreSQL 14+
- Redis 6+
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/audio-ai-studio.git
   cd audio-ai-studio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in the required environment variables:
   ```env
   # Database
   DATABASE_URL="postgresql://username:password@localhost:5432/audio_ai_studio"
   
   # NextAuth
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key"
   
   # Stripe
   STRIPE_PUBLISHABLE_KEY="pk_test_..."
   STRIPE_SECRET_KEY="sk_test_..."
   
   # AI Services
   OPENAI_API_KEY="sk-..."
   ELEVENLABS_API_KEY="..."
   ASSEMBLYAI_API_KEY="..."
   
   # AWS S3
   AWS_ACCESS_KEY_ID="..."
   AWS_SECRET_ACCESS_KEY="..."
   AWS_S3_BUCKET="audio-ai-studio"
   ```

4. **Database setup**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   ├── tts/           # Text-to-speech API
│   │   ├── stt/           # Speech-to-text API
│   │   ├── voice-clone/   # Voice cloning API
│   │   └── jobs/          # Job management API
│   ├── studio/            # Studio interface
│   ├── auth/              # Authentication pages
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/                # Reusable UI components
│   ├── studio/            # Studio-specific components
│   ├── landing/           # Landing page components
│   └── navigation/        # Navigation components
├── lib/                   # Utility libraries
│   ├── prisma.ts          # Database client
│   └── utils.ts           # Helper functions
├── types/                 # TypeScript type definitions
└── hooks/                 # Custom React hooks
```

## 🔧 API Documentation

### Authentication
All API endpoints require authentication via NextAuth.js session.

### Text-to-Speech
```bash
POST /api/tts/generate
Content-Type: application/json

{
  "text": "Hello, world!",
  "voiceId": "voice_123",
  "settings": {
    "speed": 1.0,
    "pitch": 0,
    "volume": 80
  },
  "format": "mp3",
  "quality": "high"
}
```

### Speech-to-Text
```bash
POST /api/stt/transcribe
Content-Type: application/json

{
  "audioUrl": "https://example.com/audio.mp3",
  "language": "en",
  "settings": {
    "enablePunctuation": true,
    "enableSpeakerDiarization": false
  },
  "format": "json"
}
```

### Voice Cloning
```bash
POST /api/voice-clone/create
Content-Type: application/json

{
  "name": "My Custom Voice",
  "cloneType": "instant",
  "trainingSamples": [
    {
      "url": "https://example.com/sample1.mp3",
      "duration": 15,
      "quality": "high"
    }
  ]
}
```

## 💳 Pricing Tiers

| Plan | Price | Credits | Features |
|------|-------|---------|----------|
| Free | $0/month | 10k | Basic TTS, STT, Studio access |
| Starter | $5/month | 30k | Commercial license, voice cloning |
| Creator | $11/month | 100k | Professional cloning, higher quality |
| Pro | $99/month | 500k | PCM output, priority support |
| Scale | $330/month | 2M + 3 seats | Multi-seat workspace |
| Business | $1320/month | 11M + 5 seats | Low-latency, dedicated support |
| Enterprise | Custom | Custom | Custom features, SLA |

## 🔒 Security

- **Data Encryption**: All data encrypted at rest and in transit
- **Authentication**: Secure session-based authentication
- **API Security**: Rate limiting and request validation
- **Compliance**: GDPR, CCPA, and SOC 2 compliant
- **Audit Logs**: Comprehensive activity logging

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Docker
```bash
docker build -t audio-ai-studio .
docker run -p 3000:3000 audio-ai-studio
```

### Manual Deployment
```bash
npm run build
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [docs.audioaistudio.com](https://docs.audioaistudio.com)
- **Email**: support@audioaistudio.com
- **Discord**: [Join our community](https://discord.gg/audioaistudio)
- **GitHub Issues**: [Report bugs](https://github.com/your-username/audio-ai-studio/issues)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [shadcn/ui](https://ui.shadcn.com/) - UI components
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Prisma](https://prisma.io/) - Database ORM
- [ElevenLabs](https://elevenlabs.io/) - Voice AI
- [OpenAI](https://openai.com/) - Language models

---

Built with ❤️ by the Audio AI Studio team