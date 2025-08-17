#!/bin/bash

# TODO App Deployment Script for AWS Elastic Beanstalk

echo "🚀 Starting deployment process..."

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this script from the project root."
    exit 1
fi

# Install production dependencies
echo "📦 Installing production dependencies..."
npm install --production

# Remove development dependencies from node_modules
echo "🧹 Cleaning up development dependencies..."
npm prune --production

# Create deployment package
echo "📦 Creating deployment package..."
DEPLOYMENT_NAME="todo-app-$(date +%Y%m%d-%H%M%S).zip"

# Exclude unnecessary files from deployment
zip -r "$DEPLOYMENT_NAME" . \
    -x "node_modules/*" \
    -x ".git/*" \
    -x ".env*" \
    -x "*.log" \
    -x "deploy.sh" \
    -x "README.md" \
    -x ".ebextensions/*" \
    -x "*.zip"

echo "✅ Deployment package created: $DEPLOYMENT_NAME"
echo ""
echo "📋 Next steps:"
echo "1. Upload $DEPLOYMENT_NAME to AWS Elastic Beanstalk"
echo "2. Set environment variables:"
echo "   - DATABASE_URL: Your PostgreSQL connection string"
echo "   - NODE_ENV: production"
echo "3. Deploy and wait for completion"
echo ""
echo "🔗 For detailed deployment instructions, see README.md"
