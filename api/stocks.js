/**
 * Vercel Serverless Function: Stock Price Data Fetcher
 *
 * Fetches real-time stock prices for major technology competitors
 * from API Ninjas Stock Price API and returns formatted data
 * for the competitive intelligence dashboard.
 *
 * Environment Variables Required:
 * - API_KEY: API Ninjas API key for authentication
 */

// List of competitor companies to track
const COMPANIES = [
  { ticker: 'AAPL', name: 'Apple Inc.' },
  { ticker: 'MSFT', name: 'Microsoft Corporation' },
  { ticker: 'GOOGL', name: 'Alphabet Inc.' },
  { ticker: 'META', name: 'Meta Platforms Inc.' },
  { ticker: 'AMZN', name: 'Amazon.com Inc.' }
];

/**
 * Fetches stock price for a single ticker symbol
 * @param {string} ticker - Stock ticker symbol
 * @param {string} apiKey - API Ninjas API key
 * @returns {Promise<Object>} Stock price data
 */
async function fetchStockPrice(ticker, apiKey) {
  const url = `https://api.api-ninjas.com/v1/stockprice?ticker=${ticker}`;

  try {
    const response = await fetch(url, {
      headers: {
        'X-Api-Key': apiKey
      }
    });

    if (!response.ok) {
      throw new Error(`API request failed for ${ticker}: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching ${ticker}:`, error.message);
    throw error;
  }
}

/**
 * Main handler function for the serverless endpoint
 */
export default async function handler(req, res) {
  // Set CORS headers to allow requests from any origin
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Only allow GET requests
  if (req.method !== 'GET') {
    return res.status(405).json({
      error: 'Method not allowed',
      message: 'This endpoint only accepts GET requests'
    });
  }

  // Validate API key is configured
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error('API_KEY environment variable is not configured');
    return res.status(500).json({
      error: 'Server configuration error',
      message: 'API key is not configured. Please contact administrator.'
    });
  }

  try {
    // Fetch stock prices for all companies in parallel
    const stockPromises = COMPANIES.map(async (company) => {
      try {
        const stockData = await fetchStockPrice(company.ticker, apiKey);

        return {
          ticker: company.ticker,
          companyName: company.name,
          price: stockData.price || null,
          timestamp: new Date().toISOString()
        };
      } catch (error) {
        // If individual stock fetch fails, return error state for that stock
        console.error(`Failed to fetch ${company.ticker}:`, error.message);
        return {
          ticker: company.ticker,
          companyName: company.name,
          price: null,
          error: 'Failed to fetch price',
          timestamp: new Date().toISOString()
        };
      }
    });

    // Wait for all stock price requests to complete
    const stocks = await Promise.all(stockPromises);

    // Add metadata to response
    const response = {
      success: true,
      data: stocks,
      timestamp: new Date().toISOString(),
      count: stocks.length
    };

    // Return successful response with data
    return res.status(200).json(response);

  } catch (error) {
    // Handle unexpected errors
    console.error('Unexpected error in stocks API:', error);
    return res.status(500).json({
      error: 'Internal server error',
      message: 'An unexpected error occurred while fetching stock data',
      timestamp: new Date().toISOString()
    });
  }
}
