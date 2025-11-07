import products from '../../public/data/products.json';

export const handler = async (event) => {
  // Enable CORS
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE'
  };

  try {
    // Handle search query if present
    const { queryStringParameters } = event;
    let filteredProducts = [...products];
    
    if (queryStringParameters?.search) {
      const searchTerm = queryStringParameters.search.toLowerCase();
      filteredProducts = products.filter(product => {
        const nameMatch = product.name.toLowerCase().includes(searchTerm);
        const keywordMatch = product.keywords.some(keyword => 
          keyword.toLowerCase().includes(searchTerm)
        );
        return nameMatch || keywordMatch;
      });
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify(filteredProducts)
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Failed to fetch products' })
    };
  }
};