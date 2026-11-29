/** @type {import('next-sitemap').IConfig} */
export default {
  siteUrl: 'https://cabatdoor.com',
  generateRobotsTxt: true,
  generateIndexSitemap: true,
  sitemapSize: 5000,
  changefreq: 'daily',
  priority: 0.7,
  exclude: ['/admin', '/private', '/api/*'],

  // Add additional paths for city-to-city routes
  additionalPaths: async (config) => {
    const cities = [
      // Bihar
      'patna', 'gaya', 'muzaffarpur', 'bhagalpur', 'darbhanga', 'purnia', 'arrah', 'begusarai', 'katihar',
      // Uttar Pradesh
      'lucknow', 'kanpur', 'varanasi', 'allahabad', 'agra', 'meerut',
      // Jharkhand
      'ranchi', 'jamshedpur', 'dhanbad', 'bokaro',
      // West Bengal
      'kolkata', 'siliguri', 'howrah', 'durgapur', 'asansol',
      // Delhi NCR
      'delhi', 'gurgaon', 'noida'
    ];

    const paths = [];

    // Generate popular city-to-city routes (comprehensive combinations)
    const popularRoutes = [
      // Major Inter-state routes (Bihar-UP-Jharkhand)
      ['patna', 'lucknow'], ['lucknow', 'patna'],
      ['patna', 'kanpur'], ['kanpur', 'patna'],
      ['patna', 'varanasi'], ['varanasi', 'patna'],
      ['patna', 'allahabad'], ['allahabad', 'patna'],
      ['patna', 'agra'], ['agra', 'patna'],
      ['patna', 'ranchi'], ['ranchi', 'patna'],
      ['patna', 'jamshedpur'], ['jamshedpur', 'patna'],
      ['patna', 'dhanbad'], ['dhanbad', 'patna'],
      ['patna', 'bokaro'], ['bokaro', 'patna'],

      // Lucknow connections
      ['lucknow', 'ranchi'], ['ranchi', 'lucknow'],
      ['lucknow', 'jamshedpur'], ['jamshedpur', 'lucknow'],
      ['lucknow', 'dhanbad'], ['dhanbad', 'lucknow'],
      ['lucknow', 'bokaro'], ['bokaro', 'lucknow'],
      ['lucknow', 'gaya'], ['gaya', 'lucknow'],
      ['lucknow', 'muzaffarpur'], ['muzaffarpur', 'lucknow'],
      ['lucknow', 'bhagalpur'], ['bhagalpur', 'lucknow'],

      // Kanpur connections
      ['kanpur', 'ranchi'], ['ranchi', 'kanpur'],
      ['kanpur', 'jamshedpur'], ['jamshedpur', 'kanpur'],
      ['kanpur', 'dhanbad'], ['dhanbad', 'kanpur'],
      ['kanpur', 'patna'], ['patna', 'kanpur'],
      ['kanpur', 'gaya'], ['gaya', 'kanpur'],

      // Varanasi connections
      ['varanasi', 'ranchi'], ['ranchi', 'varanasi'],
      ['varanasi', 'jamshedpur'], ['jamshedpur', 'varanasi'],
      ['varanasi', 'dhanbad'], ['dhanbad', 'varanasi'],
      ['varanasi', 'bokaro'], ['bokaro', 'varanasi'],
      ['varanasi', 'gaya'], ['gaya', 'varanasi'],

      // Allahabad connections
      ['allahabad', 'ranchi'], ['ranchi', 'allahabad'],
      ['allahabad', 'jamshedpur'], ['jamshedpur', 'allahabad'],
      ['allahabad', 'dhanbad'], ['dhanbad', 'allahabad'],
      ['allahabad', 'gaya'], ['gaya', 'allahabad'],

      // Agra connections
      ['agra', 'ranchi'], ['ranchi', 'agra'],
      ['agra', 'jamshedpur'], ['jamshedpur', 'agra'],
      ['agra', 'dhanbad'], ['dhanbad', 'agra'],
      ['agra', 'patna'], ['patna', 'agra'],

      // Ranchi connections
      ['ranchi', 'gaya'], ['gaya', 'ranchi'],
      ['ranchi', 'muzaffarpur'], ['muzaffarpur', 'ranchi'],
      ['ranchi', 'bhagalpur'], ['bhagalpur', 'ranchi'],
      ['ranchi', 'darbhanga'], ['darbhanga', 'ranchi'],
      ['ranchi', 'purnia'], ['purnia', 'ranchi'],

      // Jamshedpur connections
      ['jamshedpur', 'gaya'], ['gaya', 'jamshedpur'],
      ['jamshedpur', 'muzaffarpur'], ['muzaffarpur', 'jamshedpur'],
      ['jamshedpur', 'bhagalpur'], ['bhagalpur', 'jamshedpur'],
      ['jamshedpur', 'patna'], ['patna', 'jamshedpur'],

      // Dhanbad connections
      ['dhanbad', 'gaya'], ['gaya', 'dhanbad'],
      ['dhanbad', 'muzaffarpur'], ['muzaffarpur', 'dhanbad'],
      ['dhanbad', 'bhagalpur'], ['bhagalpur', 'dhanbad'],
      ['dhanbad', 'darbhanga'], ['darbhanga', 'dhanbad'],

      // Bokaro connections
      ['bokaro', 'gaya'], ['gaya', 'bokaro'],
      ['bokaro', 'muzaffarpur'], ['muzaffarpur', 'bokaro'],
      ['bokaro', 'bhagalpur'], ['bhagalpur', 'bokaro'],
      ['bokaro', 'patna'], ['patna', 'bokaro'],

      // Major Bihar cities interconnections
      ['patna', 'gaya'], ['gaya', 'patna'],
      ['patna', 'muzaffarpur'], ['muzaffarpur', 'patna'],
      ['patna', 'bhagalpur'], ['bhagalpur', 'patna'],
      ['patna', 'darbhanga'], ['darbhanga', 'patna'],
      ['patna', 'purnia'], ['purnia', 'patna'],
      ['patna', 'chhapra'], ['chhapra', 'patna'],
      ['patna', 'munger'], ['munger', 'patna'],
      ['patna', 'samastipur'], ['samastipur', 'patna'],
      ['patna', 'hajipur'], ['hajipur', 'patna'],

      // Major UP cities interconnections
      ['lucknow', 'kanpur'], ['kanpur', 'lucknow'],
      ['lucknow', 'varanasi'], ['varanasi', 'lucknow'],
      ['lucknow', 'allahabad'], ['allahabad', 'lucknow'],
      ['lucknow', 'agra'], ['agra', 'lucknow'],
      ['lucknow', 'meerut'], ['meerut', 'lucknow'],
      ['lucknow', 'ghaziabad'], ['ghaziabad', 'lucknow'],
      ['lucknow', 'moradabad'], ['moradabad', 'lucknow'],
      ['lucknow', 'aligarh'], ['aligarh', 'lucknow'],
      ['lucknow', 'bareilly'], ['bareilly', 'lucknow'],
      ['lucknow', 'gorakhpur'], ['gorakhpur', 'lucknow'],
      ['lucknow', 'faizabad'], ['faizabad', 'lucknow'],
      ['lucknow', 'jhansi'], ['jhansi', 'lucknow'],

      // Kanpur connections within UP
      ['kanpur', 'allahabad'], ['allahabad', 'kanpur'],
      ['kanpur', 'agra'], ['agra', 'kanpur'],
      ['kanpur', 'meerut'], ['meerut', 'kanpur'],
      ['kanpur', 'jhansi'], ['jhansi', 'kanpur'],

      // Varanasi connections within UP
      ['varanasi', 'allahabad'], ['allahabad', 'varanasi'],
      ['varanasi', 'gorakhpur'], ['gorakhpur', 'varanasi'],
      ['varanasi', 'faizabad'], ['faizabad', 'varanasi'],

      // Agra connections within UP
      ['agra', 'meerut'], ['meerut', 'agra'],
      ['agra', 'aligarh'], ['aligarh', 'agra'],
      ['agra', 'jhansi'], ['jhansi', 'agra'],

      // Major Jharkhand cities interconnections
      ['ranchi', 'jamshedpur'], ['jamshedpur', 'ranchi'],
      ['ranchi', 'dhanbad'], ['dhanbad', 'ranchi'],
      ['ranchi', 'bokaro'], ['bokaro', 'ranchi'],
      ['ranchi', 'hazaribagh'], ['hazaribagh', 'ranchi'],
      ['ranchi', 'giridih'], ['giridih', 'ranchi'],
      ['ranchi', 'ramgarh'], ['ramgarh', 'ranchi'],
      ['jamshedpur', 'dhanbad'], ['dhanbad', 'jamshedpur'],
      ['jamshedpur', 'bokaro'], ['bokaro', 'jamshedpur'],
      ['dhanbad', 'bokaro'], ['bokaro', 'dhanbad']
    ];

    popularRoutes.forEach(([fromCity, toCity]) => {
      paths.push({
        loc: `/cab-from-${fromCity}-to-${toCity}`,
        changefreq: 'weekly',
        priority: 0.8,
        lastmod: new Date().toISOString(),
      });
    });

    return paths;
  },

  transform: async (config, path) => {
    // Special handling for city-to-city routes
    if (path.startsWith('/cab-from-')) {
      return {
        loc: path,
        changefreq: 'weekly',
        priority: 0.8,
        lastmod: new Date().toISOString(),
      };
    }

    return {
      loc: path,
      changefreq: path === '/' ? 'daily' :
                  path === '/about' || path === '/contact' ? 'monthly' :
                  path === '/services' ? 'weekly' :
                  config.changefreq,
      priority: path === '/' ? 1.0 :
                path === '/about' || path === '/contact' ? 0.7 :
                path === '/services' ? 0.8 :
                config.priority,
      lastmod: new Date().toISOString(),
    };
  },
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/private', '/api/*'],
      },
    ],
    additionalSitemaps: [
      'https://cabatdoor.com/sitemap-bihar.xml',
      'https://cabatdoor.com/sitemap-jharkhand.xml',
      'https://cabatdoor.com/sitemap-up.xml',
      'https://cabatdoor.com/sitemap-west-bengal.xml',
    ],
  },
};