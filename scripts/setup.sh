#!/bin/bash

# Audio AI Studio Setup Script

echo "🎵 Setting up Audio AI Studio..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo "⚠️  .env.local not found. Creating from .env.example..."
    cp .env.example .env.local
    echo "📝 Please edit .env.local with your configuration before continuing."
    echo "   Required: DATABASE_URL, NEXTAUTH_SECRET, and API keys"
    read -p "Press Enter when you've configured .env.local..."
fi

# Check if Prisma is available
if ! command -v npx &> /dev/null; then
    echo "❌ npx is not available. Please install npm first."
    exit 1
fi

# Generate Prisma client
echo "🔧 Generating Prisma client..."
npx prisma generate

# Check if database is accessible
echo "🗄️  Checking database connection..."
if npx prisma db push --accept-data-loss; then
    echo "✅ Database schema updated successfully"
else
    echo "❌ Failed to connect to database. Please check your DATABASE_URL in .env.local"
    echo "   Make sure PostgreSQL is running and accessible."
    exit 1
fi

# Create admin user (optional)
echo "👤 Would you like to create an admin user? (y/n)"
read -p "> " create_admin

if [ "$create_admin" = "y" ] || [ "$create_admin" = "Y" ]; then
    echo "Creating admin user..."
    # This would typically be done through a separate script or API
    echo "📝 Admin user creation not implemented yet. Please create an account through the web interface."
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "To start the development server:"
echo "  npm run dev"
echo ""
echo "To open the database in Prisma Studio:"
echo "  npm run db:studio"
echo ""
echo "The application will be available at http://localhost:3000"
echo ""
echo "Next steps:"
echo "1. Configure your AI service API keys in .env.local"
echo "2. Set up Stripe for payment processing"
echo "3. Configure AWS S3 for file storage"
echo "4. Start the development server with 'npm run dev'"