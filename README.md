# Competitive Intelligence Dashboard

A production-ready business intelligence dashboard for tracking competitor stock performance in the technology sector. Built for deployment on Vercel with serverless architecture.

![Dashboard Preview](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-black)
![License](https://img.shields.io/badge/License-MIT-blue)

## 🎯 Features

### Dashboard Capabilities
- **Real-time Stock Tracking**: Monitor AAPL, MSFT, GOOGL, META, and AMZN
- **Visual Intelligence**: Highest price highlighted in green, lowest in red
- **Data Export**: One-click CSV export for reports and presentations
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Accessibility**: WCAG AA compliant with high-contrast design
- **Professional UI**: Business-ready interface suitable for presentations

### Technical Features
- ✅ Serverless architecture (Vercel Functions)
- ✅ Secure API key management via environment variables
- ✅ Comprehensive error handling and loading states
- ✅ Smooth animations and transitions
- ✅ No framework dependencies (vanilla JavaScript)
- ✅ Production-quality code with detailed comments

## 🚀 Quick Deploy

### Deploy to Vercel

1. **Fork/Clone this repository**

2. **Get API Key**
   - Sign up at [API Ninjas](https://api-ninjas.com/)
   - Navigate to your profile to get your API key

3. **Deploy to Vercel**
   ```bash
   vercel
   ```

4. **Set Environment Variable**
   - In Vercel Dashboard, go to: Project Settings → Environment Variables
   - Add variable: `API_KEY` with your API Ninjas key
   - Redeploy the project for changes to take effect

### Local Development

1. **Install Vercel CLI** (if not already installed)
   ```bash
   npm install -g vercel
   ```

2. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd vercel-thing
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env and add your API_KEY
   ```

4. **Run development server**
   ```bash
   vercel dev
   ```

5. **Open browser**
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
vercel-thing/
├── api/
│   └── stocks.js          # Serverless function for API calls
├── index.html             # Main dashboard interface
├── vercel.json           # Vercel deployment configuration
├── package.json          # Project metadata
├── .env.example          # Environment variable template
└── README.md             # This file
```

## 🔧 Configuration

### Tracked Companies

To modify the list of tracked companies, edit the `COMPANIES` array in `/api/stocks.js`:

```javascript
const COMPANIES = [
  { ticker: 'AAPL', name: 'Apple Inc.' },
  { ticker: 'MSFT', name: 'Microsoft Corporation' },
  // Add more companies here
];
```

### API Endpoint

The dashboard fetches data from:
- **Development**: `http://localhost:3000/api/stocks`
- **Production**: `https://your-domain.vercel.app/api/stocks`

## 📊 API Response Format

```json
{
  "success": true,
  "data": [
    {
      "ticker": "AAPL",
      "companyName": "Apple Inc.",
      "price": 178.23,
      "timestamp": "2025-11-10T15:30:00.000Z"
    }
  ],
  "timestamp": "2025-11-10T15:30:00.000Z",
  "count": 5
}
```

## 🎨 Customization

### Colors
Edit CSS variables in `index.html` to match your brand:

```css
:root {
  --primary-bg: #0a0e27;
  --accent-blue: #4a9eff;
  --accent-green: #00c853;
  --accent-red: #ff1744;
}
```

### Styling
All styles are embedded in `index.html` for easy customization and deployment.

## 🔒 Security

- API key is stored securely in environment variables
- CORS headers configured for security
- Input sanitization to prevent XSS attacks
- No sensitive data exposed in client-side code

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🐛 Troubleshooting

### "Unable to load data" Error

1. **Check API Key**: Verify `API_KEY` is set in Vercel environment variables
2. **API Limits**: Ensure you haven't exceeded API Ninjas rate limits
3. **Network**: Check if api-ninjas.com is accessible

### Vercel Deployment Issues

1. **Serverless Function Timeout**: Default is 10s, increase if needed
2. **Environment Variables**: Redeploy after adding environment variables
3. **Build Logs**: Check Vercel dashboard for detailed error messages

## 📝 License

MIT License - feel free to use this for commercial and personal projects.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 💼 Business Use Cases

- **Market Analysis**: Track competitor valuations in real-time
- **Investment Research**: Monitor technology sector performance
- **Board Presentations**: Export data for reports and presentations
- **Competitive Intelligence**: Identify market trends and shifts
- **Strategic Planning**: Use stock performance as market indicators

## 🔗 Resources

- [API Ninjas Documentation](https://api-ninjas.com/api/stockprice)
- [Vercel Documentation](https://vercel.com/docs)
- [Vercel Serverless Functions](https://vercel.com/docs/functions)

## 📧 Support

For issues and questions, please open a GitHub issue or contact the maintainer.

---

**Built with ❤️ for business intelligence professionals**
