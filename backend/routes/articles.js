const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

// Load articles data
const articlesData = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../data/sample_articles.json'), 'utf8')
);

// GET /api/articles - Get all articles with filtering
router.get('/', (req, res) => {
  try {
    const { category, crop, language, search, page = 1, limit = 20 } = req.query;
    let articles = articlesData.articles;

    // Filter by category
    if (category) {
      articles = articles.filter(article => article.category === category);
    }

    // Filter by crop
    if (crop) {
      articles = articles.filter(article => article.crop === crop || article.crop === 'general');
    }

    // Filter by language
    if (language) {
      articles = articles.filter(article => article.language === language);
    }

    // Search functionality
    if (search) {
      const searchQuery = search.toLowerCase();
      articles = articles.filter(article => 
        article.title.toLowerCase().includes(searchQuery) ||
        article.title_en.toLowerCase().includes(searchQuery) ||
        article.content.toLowerCase().includes(searchQuery) ||
        article.content_en.toLowerCase().includes(searchQuery) ||
        article.tags.some(tag => tag.toLowerCase().includes(searchQuery))
      );
    }

    // Sort by creation date (newest first)
    articles.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + parseInt(limit);
    const paginatedArticles = articles.slice(startIndex, endIndex);

    res.json({
      success: true,
      data: {
        articles: paginatedArticles,
        pagination: {
          current_page: parseInt(page),
          total_pages: Math.ceil(articles.length / limit),
          total_articles: articles.length,
          has_next: endIndex < articles.length,
          has_prev: page > 1
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch articles'
    });
  }
});

// GET /api/articles/:id - Get specific article
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const article = articlesData.articles.find(a => a.id === id);

    if (!article) {
      return res.status(404).json({
        success: false,
        error: 'Article not found'
      });
    }

    res.json({
      success: true,
      data: article
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch article'
    });
  }
});

// POST /api/articles - Create new article (Admin only)
router.post('/', (req, res) => {
  try {
    const { title, title_en, crop, category, language, content, content_en, tags, author } = req.body;

    // Validate required fields
    if (!title || !content || !category) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: title, content, category'
      });
    }

    // Create new article
    const newArticle = {
      id: `article_${Date.now()}`,
      title: title,
      title_en: title_en || title,
      crop: crop || 'general',
      category: category,
      language: language || 'hindi',
      content: content,
      content_en: content_en || content,
      tags: tags || [],
      author: author || 'AgroAI Team',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    // Add to articles array
    articlesData.articles.push(newArticle);

    // Save to file (in production, this would be database)
    fs.writeFileSync(
      path.join(__dirname, '../data/sample_articles.json'),
      JSON.stringify(articlesData, null, 2)
    );

    res.status(201).json({
      success: true,
      data: newArticle,
      message: 'Article created successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to create article'
    });
  }
});

// PUT /api/articles/:id - Update article (Admin only)
router.put('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const articleIndex = articlesData.articles.findIndex(a => a.id === id);
    if (articleIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Article not found'
      });
    }

    // Update article
    articlesData.articles[articleIndex] = {
      ...articlesData.articles[articleIndex],
      ...updates,
      updated_at: new Date().toISOString()
    };

    // Save to file
    fs.writeFileSync(
      path.join(__dirname, '../data/sample_articles.json'),
      JSON.stringify(articlesData, null, 2)
    );

    res.json({
      success: true,
      data: articlesData.articles[articleIndex],
      message: 'Article updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to update article'
    });
  }
});

// DELETE /api/articles/:id - Delete article (Admin only)
router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;

    const articleIndex = articlesData.articles.findIndex(a => a.id === id);
    if (articleIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Article not found'
      });
    }

    // Remove article
    const deletedArticle = articlesData.articles.splice(articleIndex, 1)[0];

    // Save to file
    fs.writeFileSync(
      path.join(__dirname, '../data/sample_articles.json'),
      JSON.stringify(articlesData, null, 2)
    );

    res.json({
      success: true,
      data: deletedArticle,
      message: 'Article deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to delete article'
    });
  }
});

// GET /api/articles/categories - Get available categories
router.get('/meta/categories', (req, res) => {
  try {
    const categories = [...new Set(articlesData.articles.map(article => article.category))];
    
    res.json({
      success: true,
      data: categories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch categories'
    });
  }
});

// GET /api/articles/crops - Get available crops
router.get('/meta/crops', (req, res) => {
  try {
    const crops = [...new Set(articlesData.articles.map(article => article.crop))];
    
    res.json({
      success: true,
      data: crops
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch crops'
    });
  }
});

module.exports = router;
