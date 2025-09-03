import express, { Request, Response } from 'express';
import axios from 'axios';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'OK' });
});

// Simple proxy with mock data for UpHail
app.all('/proxy/:service/*', async (req: Request, res: Response) => {
  try {
    const service = req.params.service;
    const path = req.params[0];
    
    // Return mock data for UpHail to avoid authentication issues
    if (service === 'uphail') {
      const mockData = {
        service: 'UpHail',
        path: path,
        method: req.method,
        query: req.query,
        data: {
          rides: [
            {
              id: 'uphail_001',
              type: 'Standard',
              price: 15.50,
              eta: '8 minutes',
              driver: 'John Doe',
              rating: 4.8
            },
            {
              id: 'uphail_002',
              type: 'Premium',
              price: 22.75,
              eta: '5 minutes',
              driver: 'Jane Smith',
              rating: 4.9
            }
          ],
          timestamp: new Date().toISOString(),
          status: 'success'
        }
      };
      return res.json(mockData);
    }
    
    const services: { [key: string]: string } = {
      'uber': 'https://api.uber.com',
      'lyft': 'https://api.lyft.com',
      'uphail': 'https://api.uphail.com'
    };
    
    const baseUrl = services[service];
    if (!baseUrl) {
      return res.status(400).json({ error: `Unknown service: ${service}` });
    }
    
    const response = await axios({
      method: req.method as any,
      url: `${baseUrl}/${path}`,
      params: req.query,
      data: req.body
    });
    
    res.json(response.data);
  } catch (error: any) {
    res.status(500).json({ error: 'Proxy failed', message: error.message });
  }
});

// Simple comparison with dynamic pricing
app.get('/compare', (req: Request, res: Response) => {
  const { from, to } = req.query;
  
  // Generate dynamic prices based on route hash for consistency
  const routeHash = ((from as string || '') + (to as string || '')).length;
  const basePrice = 8 + (routeHash % 10); // Base price between 8-18
  
  const uberPrice = basePrice + (routeHash % 3) + 0.5; // Add variation
  const lyftPrice = basePrice + (routeHash % 4) - 1.2; // Different variation
  
  res.json({
    from, to,
    services: [
      { name: 'Uber', price: Math.round(uberPrice * 100) / 100 },
      { name: 'Lyft', price: Math.round(lyftPrice * 100) / 100 }
    ]
  });
});

app.listen(PORT, () => {
  console.log(`Proxy server running on port ${PORT}`);
});
