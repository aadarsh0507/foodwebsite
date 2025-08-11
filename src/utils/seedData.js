export const seedData = {
  categories: [
    {
      id: '1',
      name: 'Starters',
      description: 'Delicious appetizers to begin your culinary journey',
      image: '/images/categories/starters.jpg',
      order: 1,
      isActive: true
    },
    {
      id: '2',
      name: 'Main Course',
      description: 'Hearty and flavorful main dishes',
      image: '/images/categories/main-course.jpg',
      order: 2,
      isActive: true
    },
    {
      id: '3',
      name: 'Desserts',
      description: 'Sweet endings to your perfect meal',
      image: '/images/categories/desserts.jpg',
      order: 3,
      isActive: true
    },
    {
      id: '4',
      name: 'Beverages',
      description: 'Refreshing drinks and specialty cocktails',
      image: '/images/categories/beverages.jpg',
      order: 4,
      isActive: true
    },
    {
      id: '5',
      name: 'Salads',
      description: 'Fresh and healthy salad options',
      image: '/images/categories/salads.jpg',
      order: 5,
      isActive: true
    }
  ],
  
  products: [
    // Starters
    {
      id: '1',
      name: 'Bruschetta al Pomodoro',
      description: 'Toasted bread topped with fresh tomatoes, basil, and extra virgin olive oil',
      price: 8.99,
      image: '/images/products/bruschetta.jpg',
      categoryId: '1',
      isAvailable: true,
      isFeatured: true
    },
    {
      id: '2',
      name: 'Calamari Fritti',
      description: 'Crispy fried calamari served with marinara sauce and lemon wedges',
      price: 12.99,
      image: '/images/products/calamari.jpg',
      categoryId: '1',
      isAvailable: true,
      isFeatured: false
    },
    {
      id: '3',
      name: 'Mozzarella Sticks',
      description: 'Golden fried mozzarella cheese sticks with marinara dipping sauce',
      price: 9.99,
      image: '/images/products/mozzarella-sticks.jpg',
      categoryId: '1',
      isAvailable: true,
      isFeatured: false
    },
    
    // Main Course
    {
      id: '4',
      name: 'Grilled Salmon',
      description: 'Fresh Atlantic salmon grilled to perfection with seasonal vegetables',
      price: 24.99,
      image: '/images/products/grilled-salmon.jpg',
      categoryId: '2',
      isAvailable: true,
      isFeatured: true
    },
    {
      id: '5',
      name: 'Beef Tenderloin',
      description: 'Premium cut beef tenderloin with red wine reduction sauce',
      price: 32.99,
      image: '/images/products/beef-tenderloin.jpg',
      categoryId: '2',
      isAvailable: true,
      isFeatured: true
    },
    {
      id: '6',
      name: 'Chicken Marsala',
      description: 'Pan-seared chicken breast in marsala wine sauce with mushrooms',
      price: 21.99,
      image: '/images/products/chicken-marsala.jpg',
      categoryId: '2',
      isAvailable: true,
      isFeatured: false
    },
    {
      id: '7',
      name: 'Vegetable Risotto',
      description: 'Creamy Arborio rice with seasonal vegetables and parmesan cheese',
      price: 18.99,
      image: '/images/products/vegetable-risotto.jpg',
      categoryId: '2',
      isAvailable: true,
      isFeatured: false
    },
    
    // Desserts
    {
      id: '8',
      name: 'Tiramisu',
      description: 'Classic Italian dessert with coffee-soaked ladyfingers and mascarpone cream',
      price: 9.99,
      image: '/images/products/tiramisu.jpg',
      categoryId: '3',
      isAvailable: true,
      isFeatured: true
    },
    {
      id: '9',
      name: 'Chocolate Lava Cake',
      description: 'Warm chocolate cake with molten chocolate center, served with vanilla ice cream',
      price: 11.99,
      image: '/images/products/chocolate-lava-cake.jpg',
      categoryId: '3',
      isAvailable: true,
      isFeatured: false
    },
    
    // Beverages
    {
      id: '10',
      name: 'Fresh Fruit Smoothie',
      description: 'Blend of seasonal fruits with yogurt and honey',
      price: 6.99,
      image: '/images/products/fruit-smoothie.jpg',
      categoryId: '4',
      isAvailable: true,
      isFeatured: false
    },
    {
      id: '11',
      name: 'Signature Cocktail',
      description: 'House special cocktail with premium spirits and fresh ingredients',
      price: 12.99,
      image: '/images/products/signature-cocktail.jpg',
      categoryId: '4',
      isAvailable: true,
      isFeatured: true
    },
    
    // Salads
    {
      id: '12',
      name: 'Caesar Salad',
      description: 'Crisp romaine lettuce with parmesan cheese, croutons, and caesar dressing',
      price: 14.99,
      image: '/images/products/caesar-salad.jpg',
      categoryId: '5',
      isAvailable: true,
      isFeatured: false
    }
  ],
  
  pages: [
    {
      id: '1',
      title: 'About Us',
      slug: 'about',
      content: 'Gourmet Haven is a premium dining destination that brings together the finest ingredients, innovative culinary techniques, and warm hospitality to create unforgettable dining experiences.',
      isActive: true
    },
    {
      id: '2',
      title: 'Contact',
      slug: 'contact',
      content: 'Get in touch with us for reservations, special events, or any inquiries. We\'d love to hear from you!',
      isActive: true
    },
    {
      id: '3',
      title: 'Offers',
      slug: 'offers',
      content: 'Discover our special offers, seasonal promotions, and loyalty rewards. Great deals await our valued customers!',
      isActive: true
    },
    {
      id: '4',
      title: 'Delivery Info',
      slug: 'delivery',
      content: 'Learn about our delivery services, delivery areas, and how to place orders for delivery or takeout.',
      isActive: true
    }
  ]
}
