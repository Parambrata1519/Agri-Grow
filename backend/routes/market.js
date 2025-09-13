const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

// Load market data
const marketData = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../data/mock_market_prices.json'), 'utf8')
);

// Mock marketplace data
let marketplaceData = {
  products: [
    {
      id: 'seed_ragi_001',
      name: 'Ragi Seeds - High Yield Variety',
      name_hindi: 'रागी बीज - उच्च उत्पादक किस्म',
      category: 'seeds',
      crop: 'ragi',
      price: 120,
      unit: 'per kg',
      seller: {
        id: 'seller_001',
        name: 'Jharkhand Seeds Co.',
        rating: 4.5,
        location: 'Ranchi'
      },
      description: 'High yielding ragi seeds suitable for Jharkhand climate',
      description_hindi: 'झारखंड की जलवायु के लिए उपयुक्त उच्च उत्पादक रागी बीज',
      stock: 100,
      image: '/images/products/ragi_seeds.jpg'
    },
    {
      id: 'fertilizer_npk_001',
      name: 'NPK Fertilizer 19:19:19',
      name_hindi: 'एनपीके उर्वरक 19:19:19',
      category: 'fertilizer',
      crop: 'general',
      price: 450,
      unit: 'per 50kg bag',
      seller: {
        id: 'seller_002',
        name: 'Agro Fertilizers Ltd.',
        rating: 4.2,
        location: 'Dhanbad'
      },
      description: 'Balanced NPK fertilizer for all crops',
      description_hindi: 'सभी फसलों के लिए संतुलित एनपीके उर्वरक',
      stock: 50,
      image: '/images/products/npk_fertilizer.jpg'
    },
    {
      id: 'tool_sprayer_001',
      name: 'Hand Sprayer 5L',
      name_hindi: 'हैंड स्प्रेयर 5 लीटर',
      category: 'tools',
      crop: 'general',
      price: 850,
      unit: 'per piece',
      seller: {
        id: 'seller_003',
        name: 'Farm Tools Hub',
        rating: 4.7,
        location: 'Jamshedpur'
      },
      description: 'Manual sprayer for pesticide application',
      description_hindi: 'कीटनाशक छिड़काव के लिए मैनुअल स्प्रेयर',
      stock: 25,
      image: '/images/products/sprayer.jpg'
    },
    {
      id: 'seed_arhar_001',
      name: 'Arhar Seeds - Pigeon Pea',
      name_hindi: 'अरहर बीज - तूर',
      category: 'seeds',
      crop: 'arhar',
      price: 180,
      unit: 'per kg',
      seller: {
        id: 'seller_001',
        name: 'Jharkhand Seeds Co.',
        rating: 4.5,
        location: 'Ranchi'
      },
      description: 'High quality arhar seeds for Kharif season',
      description_hindi: 'खरीफ सीजन के लिए उच्च गुणवत्ता के अरहर बीज',
      stock: 75,
      image: '/images/products/arhar_seeds.jpg'
    }
  ],
  orders: [],
  cart: {}
};

// GET /api/market/products - Get marketplace products
router.get('/products', (req, res) => {
  try {
    const { category, crop, search, page = 1, limit = 20 } = req.query;
    let products = marketplaceData.products;

    // Filter by category
    if (category) {
      products = products.filter(p => p.category === category);
    }

    // Filter by crop
    if (crop) {
      products = products.filter(p => p.crop === crop || p.crop === 'general');
    }

    // Search functionality
    if (search) {
      const searchQuery = search.toLowerCase();
      products = products.filter(p => 
        p.name.toLowerCase().includes(searchQuery) ||
        p.name_hindi.includes(searchQuery) ||
        p.description.toLowerCase().includes(searchQuery)
      );
    }

    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + parseInt(limit);
    const paginatedProducts = products.slice(startIndex, endIndex);

    res.json({
      success: true,
      data: {
        products: paginatedProducts,
        pagination: {
          current_page: parseInt(page),
          total_pages: Math.ceil(products.length / limit),
          total_products: products.length,
          has_next: endIndex < products.length,
          has_prev: page > 1
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch products'
    });
  }
});

// GET /api/market/products/:id - Get specific product
router.get('/products/:id', (req, res) => {
  try {
    const { id } = req.params;
    const product = marketplaceData.products.find(p => p.id === id);

    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }

    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch product'
    });
  }
});

// POST /api/market/cart - Add item to cart
router.post('/cart', (req, res) => {
  try {
    const { product_id, quantity, user_id } = req.body;

    if (!product_id || !quantity || !user_id) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: product_id, quantity, user_id'
      });
    }

    const product = marketplaceData.products.find(p => p.id === product_id);
    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }

    if (product.stock < quantity) {
      return res.status(400).json({
        success: false,
        error: 'Insufficient stock'
      });
    }

    // Initialize cart for user if not exists
    if (!marketplaceData.cart[user_id]) {
      marketplaceData.cart[user_id] = [];
    }

    // Check if item already in cart
    const existingItem = marketplaceData.cart[user_id].find(item => item.product_id === product_id);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      marketplaceData.cart[user_id].push({
        product_id,
        quantity,
        added_at: new Date().toISOString()
      });
    }

    res.json({
      success: true,
      data: {
        message: 'Item added to cart',
        cart_item: {
          product_id,
          quantity,
          product_name: product.name
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to add item to cart'
    });
  }
});

// GET /api/market/cart/:user_id - Get user's cart
router.get('/cart/:user_id', (req, res) => {
  try {
    const { user_id } = req.params;
    const cart = marketplaceData.cart[user_id] || [];

    // Enrich cart with product details
    const enrichedCart = cart.map(item => {
      const product = marketplaceData.products.find(p => p.id === item.product_id);
      return {
        ...item,
        product: product ? {
          id: product.id,
          name: product.name,
          name_hindi: product.name_hindi,
          price: product.price,
          unit: product.unit,
          image: product.image,
          seller: product.seller
        } : null
      };
    });

    const totalAmount = enrichedCart.reduce((sum, item) => {
      return sum + (item.product ? item.product.price * item.quantity : 0);
    }, 0);

    res.json({
      success: true,
      data: {
        items: enrichedCart,
        total_amount: totalAmount,
        item_count: enrichedCart.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch cart'
    });
  }
});

// POST /api/market/order - Create order
router.post('/order', (req, res) => {
  try {
    const { user_id, items, shipping_address, payment_method } = req.body;

    if (!user_id || !items || !shipping_address) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: user_id, items, shipping_address'
      });
    }

    // Calculate order total
    let totalAmount = 0;
    const orderItems = items.map(item => {
      const product = marketplaceData.products.find(p => p.id === item.product_id);
      if (!product) {
        throw new Error(`Product ${item.product_id} not found`);
      }
      
      const itemTotal = product.price * item.quantity;
      totalAmount += itemTotal;

      return {
        product_id: item.product_id,
        product_name: product.name,
        quantity: item.quantity,
        unit_price: product.price,
        total_price: itemTotal
      };
    });

    // Create order
    const order = {
      id: `order_${Date.now()}`,
      user_id,
      items: orderItems,
      total_amount: totalAmount,
      shipping_address,
      payment_method: payment_method || 'cash_on_delivery',
      status: 'pending',
      created_at: new Date().toISOString(),
      estimated_delivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() // 7 days
    };

    marketplaceData.orders.push(order);

    // Clear user's cart
    marketplaceData.cart[user_id] = [];

    res.json({
      success: true,
      data: {
        order,
        message: 'Order created successfully'
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to create order'
    });
  }
});

// GET /api/market/orders/:user_id - Get user's orders
router.get('/orders/:user_id', (req, res) => {
  try {
    const { user_id } = req.params;
    const userOrders = marketplaceData.orders.filter(order => order.user_id === user_id);

    res.json({
      success: true,
      data: userOrders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch orders'
    });
  }
});

// GET /api/market/prices - Get current market prices
router.get('/prices', (req, res) => {
  try {
    res.json({
      success: true,
      data: marketData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch market prices'
    });
  }
});

module.exports = router;
