# Audio AI Studio - Professional Voice Generation Platform

A comprehensive SaaS platform that replicates and improves upon ElevenLabs' functionality, offering ultra-realistic AI voice generation, voice cloning, dubbing, and conversational AI features.

## 🚀 Features

### Core Audio AI Capabilities
- **Text-to-Speech Engine**: Multi-modal TTS with 32+ languages, adjustable prosody, speed, pitch, and SSML support
- **Voice Cloning**: Instant short-sample cloning and professional multi-sample cloning with training workflows
- **Speech-to-Text**: High-accuracy transcription with punctuation, speaker diarization, and timestamps
- **Dubbing Studio**: Video upload, automated lip-sync dubbing, subtitle import (SRT/VTT), and per-segment voice assignment
- **Conversational AI**: Voice-based chatbots with persistent context and webchat widgets
- **Music & SFX**: Royalty-free music generation and background mixing tools

### Studio & Workspace
- **Project-based Workspace**: Multi-track editor with timeline, text editor, and version history
- **Audio Processing**: Import/export audio (MP3, WAV, 44.1kHz PCM), batch processing
- **Team Collaboration**: Multi-seat workspaces with role-based access control
- **Templates**: Pre-built templates for podcasts, audiobooks, ads, and localization

### API & Integration
- **REST API**: Comprehensive endpoints for TTS, STT, voice cloning, and job management
- **SDKs**: Client libraries for JavaScript/TypeScript and Python
- **Webhooks**: Real-time notifications for job completion
- **Rate Limiting**: Tier-based API limits with usage monitoring

### Billing & Subscription
- **Flexible Pricing**: 7 tiers from Free to Enterprise with usage-based billing
- **Credits System**: Transparent credit consumption with overage billing
- **Stripe Integration**: Secure payment processing and subscription management
- **Usage Analytics**: Detailed usage logs and billing history

## 💳 Pricing Tiers

| Plan | Price | Credits/Month | Key Features |
|------|-------|---------------|--------------|
| **Free** | $0 | 10k | TTS, STT, Studio access, API access |
| **Starter** | $5 | 30k | + Commercial license, instant cloning, dubbing |
| **Creator** | $11 | 100k | + Professional cloning, higher quality audio |
| **Pro** | $99 | 500k | + 44.1kHz PCM, higher concurrency, priority support |
| **Scale** | $330 | 2M + 3 seats | + Multi-seat workspace, team controls |
| **Business** | $1320 | 11M + 5 seats | + Low-latency pricing, dedicated support |
| **Enterprise** | Custom | Custom | + Custom DPA/SLAs, HIPAA BAAs, SSO, managed services |

## 🛠 Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS, Radix UI
- **Backend**: Next.js API Routes, Prisma ORM, SQLite (dev) / PostgreSQL (prod)
- **Authentication**: NextAuth.js with Google OAuth and credentials
- **Payments**: Stripe for subscriptions and usage billing
- **File Storage**: UploadThing for audio file management
- **Real-time**: Socket.io for live updates
- **Audio Processing**: Web Audio API, WaveSurfer.js for visualization

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd audio-ai-studio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Fill in the required environment variables:
   ```env
   # Database
   DATABASE_URL="file:./dev.db"
   
   # NextAuth
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key-here"
   
   # Google OAuth (optional)
   GOOGLE_CLIENT_ID=""
   GOOGLE_CLIENT_SECRET=""
   
   # Stripe
   STRIPE_SECRET_KEY=""
   STRIPE_PUBLISHABLE_KEY=""
   STRIPE_WEBHOOK_SECRET=""
   
   # UploadThing
   UPLOADTHING_SECRET=""
   UPLOADTHING_APP_ID=""
   
   # AI Services (for production)
   ELEVENLABS_API_KEY=""
   OPENAI_API_KEY=""
   ```

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 API Usage

### Authentication
All API requests require an API key in the Authorization header:
```bash
Authorization: Bearer your-api-key-here
```

### Text-to-Speech
```bash
curl -X POST https://api.audioaistudio.com/v1/tts \
  -H "Authorization: Bearer your-api-key" \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Hello, this is a sample text for speech synthesis.",
    "voiceId": "sarah",
    "settings": {
      "language": "en",
      "speed": 1.0,
      "pitch": 1.0
    }
  }'
```

### Speech-to-Text
```bash
curl -X POST https://api.audioaistudio.com/v1/stt \
  -H "Authorization: Bearer your-api-key" \
  -H "Content-Type: application/json" \
  -d '{
    "audioUrl": "https://example.com/audio.mp3",
    "language": "auto",
    "enableDiarization": true
  }'
```

### JavaScript SDK
```javascript
import { AudioAIStudio } from '@audioaistudio/sdk'

const client = new AudioAIStudio({
  apiKey: 'your-api-key-here'
})

// Generate speech
const result = await client.tts.generate({
  text: "Hello world!",
  voiceId: "sarah"
})

console.log('Audio URL:', result.audioUrl)
```

## 🏗 Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── tts/          # Text-to-speech endpoint
│   │   ├── stt/          # Speech-to-text endpoint
│   │   ├── voices/       # Voice management
│   │   └── stripe/       # Stripe webhooks
│   ├── auth/             # Authentication pages
│   ├── dashboard/        # Main dashboard
│   ├── studio/           # TTS studio
│   ├── voice-cloning/    # Voice cloning interface
│   ├── speech-to-text/   # STT interface
│   └── billing/          # Billing & pricing
├── components/           # Reusable UI components
│   └── ui/              # Base UI components
├── lib/                 # Utility libraries
│   ├── auth.ts          # NextAuth configuration
│   ├── prisma.ts        # Database client
│   ├── stripe.ts        # Stripe configuration
│   └── utils.ts         # Helper functions
└── prisma/              # Database schema
    └── schema.prisma    # Prisma schema definition
```

## 🔒 Security & Compliance

- **Data Encryption**: All data encrypted at rest and in transit
- **Authentication**: Secure JWT-based authentication with NextAuth.js
- **Rate Limiting**: API rate limiting by subscription tier
- **HIPAA Ready**: Enterprise plans include BAA options
- **SOC 2 Compliant**: Security controls and audit logs
- **Content Moderation**: Built-in content filtering and moderation tools

## 📊 Monitoring & Analytics

- **Usage Tracking**: Detailed API usage logs and analytics
- **Performance Monitoring**: Real-time performance metrics
- **Error Tracking**: Comprehensive error logging and alerting
- **Billing Analytics**: Usage-based billing with detailed breakdowns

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
1. Build the application: `npm run build`
2. Start the production server: `npm start`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [docs.audioaistudio.com](https://docs.audioaistudio.com)
- **API Reference**: [api.audioaistudio.com/docs](https://api.audioaistudio.com/docs)
- **Community**: [Discord](https://discord.gg/audioaistudio)
- **Email**: support@audioaistudio.com

## 🗺 Roadmap

- [ ] Real-time voice synthesis streaming
- [ ] Advanced voice emotion controls
- [ ] Multi-language dubbing automation
- [ ] AI-powered script generation
- [ ] Advanced analytics dashboard
- [ ] Mobile app for iOS/Android
- [ ] Zapier/Make.com integrations
- [ ] Advanced team collaboration features

---

Built with ❤️ by the Audio AI Studio team