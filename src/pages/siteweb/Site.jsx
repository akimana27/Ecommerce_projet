import { useState, useEffect } from 'react';
import { ShoppingCart, Search, Menu, X, Heart, Star, Truck, Shield, CreditCard, ChevronRight, ArrowRight } from 'lucide-react';

export default function Site() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const products = [
    { 
      id: 1, 
      name: 'iPhone 15 Pro', 
      price: 999, 
      category: 'electronics', 
      image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&h=500&fit=crop&q=80', 
      rating: 4.8,
      description: 'The ultimate iPhone experience'
    },
    { 
      id: 2, 
      name: 'MacBook Air M2', 
      price: 1299, 
      category: 'electronics', 
      image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500&h=500&fit=crop&q=80', 
      rating: 4.9,
      description: 'Powerful and portable'
    },
    { 
      id: 3, 
      name: 'AirPods Pro', 
      price: 249, 
      category: 'audio', 
      image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=500&h=500&fit=crop&q=80', 
      rating: 4.7,
      description: 'Immersive sound experience'
    },
    { 
      id: 4, 
      name: 'Apple Watch Series 9', 
      price: 399, 
      category: 'wearables', 
      image: 'https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=500&h=500&fit=crop&q=80', 
      rating: 4.6,
      description: 'Your ultimate health companion'
    },
    { 
      id: 5, 
      name: 'iPad Pro 12.9"', 
      price: 1099, 
      category: 'electronics', 
      image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&h=500&fit=crop&q=80', 
      rating: 4.8,
      description: 'Pro performance in your hands'
    },
    { 
      id: 6, 
      name: 'Sony WH-1000XM5', 
      price: 299, 
      category: 'audio', 
      image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=500&fit=crop&q=80', 
      rating: 4.5,
      description: 'Industry-leading noise cancellation'
    },
    { 
      id: 7, 
      name: 'Samsung Galaxy Watch', 
      price: 349, 
      category: 'wearables', 
      image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&h=500&fit=crop&q=80', 
      rating: 4.4,
      description: 'Smart health monitoring'
    },
    { 
      id: 8, 
      name: 'PlayStation 5', 
      price: 499, 
      category: 'electronics', 
      image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=500&h=500&fit=crop&q=80', 
      rating: 4.9,
      description: 'Next-gen gaming console'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Products', count: products.length },
    { id: 'electronics', name: 'Electronics', count: products.filter(p => p.category === 'electronics').length },
    { id: 'audio', name: 'Audio', count: products.filter(p => p.category === 'audio').length },
    { id: 'wearables', name: 'Wearables', count: products.filter(p => p.category === 'wearables').length }
  ];

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, change) => {
    setCart(cart.map(item => {
      if (item.id === productId) {
        const newQuantity = item.quantity + change;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={{
        ...styles.header,
        backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.95)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(20px)' : 'none',
        boxShadow: isScrolled ? '0 2px 20px rgba(0,0,0,0.1)' : 'none'
      }}>
         
      <nav style={styles.nav}>
          <div style={styles.logo}>TECHSTORE</div>
          
          {/* Desktop Navigation */}
          <div style={styles.desktopNav}>
            {categories.map(category => (
              <button
                key={category.id}
                style={{
                  ...styles.navLink,
                  color: isScrolled ? '#333' : '#fff',
                  ...(selectedCategory === category.id ? styles.navLinkActive : {})
                }}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Search & Actions */}
          <div style={styles.actions}>
            <div style={{
              ...styles.searchBox,
              backgroundColor: isScrolled ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.15)'
            }}>
              <Search size={18} color={isScrolled ? "#666" : "#fff"} />
              <input
                type="text"
                placeholder="Search products..."
                style={{
                  ...styles.searchInput,
                  color: isScrolled ? '#333' : '#fff'
                }}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <button style={{
              ...styles.iconButton,
              color: isScrolled ? '#666' : '#fff'
            }}>
              <Heart size={20} />
            </button>
            
            <button 
              style={{
                ...styles.iconButton,
                color: isScrolled ? '#666' : '#fff',
                position: 'relative'
              }}
              onClick={() => setShowCart(true)}
            >
              <ShoppingCart size={20} />
              {totalItems > 0 && (
                <span style={styles.cartBadge}>{totalItems}</span>
              )}
            </button>

            <button 
              style={{
                ...styles.iconButton,
                color: isScrolled ? '#666' : '#fff'
              }}
              onClick={() => setMobileMenu(!mobileMenu)}
            >
              {mobileMenu ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {mobileMenu && (
          <div style={styles.mobileMenu}>
            <div style={styles.mobileNav}>
              {categories.map(category => (
                <button
                  key={category.id}
                  style={{
                    ...styles.navLink,
                    ...(selectedCategory === category.id ? styles.navLinkActive : {})
                  }}
                  onClick={() => {
                    setSelectedCategory(category.id);
                    setMobileMenu(false);
                  }}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>Premium Tech Store</h1>
          <p style={styles.heroSubtitle}>
            Discover the latest in technology with our carefully curated collection of premium products
          </p>
          <div style={styles.heroButtons}>
            <button style={styles.primaryButton}>
              Shop Now
              <ArrowRight size={20} style={{marginLeft: '8px'}} />
            </button>
            <button style={styles.secondaryButton}>
              View Collection
            </button>
          </div>
        </div>
        <div style={styles.heroBackground}></div>
      </section>

      {/* Stats Section */}
      <section style={styles.stats}>
        <div style={styles.statsGrid}>
          <div style={styles.statItem}>
            <div style={styles.statNumber}>10K+</div>
            <div style={styles.statLabel}>Happy Customers</div>
          </div>
          <div style={styles.statItem}>
            <div style={styles.statNumber}>200+</div>
            <div style={styles.statLabel}>Premium Brands</div>
          </div>
          <div style={styles.statItem}>
            <div style={styles.statNumber}>24/7</div>
            <div style={styles.statLabel}>Support</div>
          </div>
          <div style={styles.statItem}>
            <div style={styles.statNumber}>98%</div>
            <div style={styles.statLabel}>Satisfaction</div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section style={styles.productsSection}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>Featured Products</h2>
          <p style={styles.sectionSubtitle}>
            Carefully selected tech products for the modern lifestyle
          </p>
        </div>
        
        {/* Category Filters */}
        <div style={styles.categoryFilters}>
          {categories.map(category => (
            <button
              key={category.id}
              style={{
                ...styles.categoryButton,
                ...(selectedCategory === category.id ? styles.categoryButtonActive : {})
              }}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.name}
              <span style={styles.categoryCount}>({category.count})</span>
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div style={styles.productsGrid}>
          {filteredProducts.map(product => (
            <div key={product.id} style={styles.productCard}>
              <div style={styles.productImageContainer}>
                <img 
                  src={product.image} 
                  alt={product.name}
                  style={styles.productImage}
                />
                <div style={styles.productOverlay}>
                  <button style={styles.wishlistButton}>
                    <Heart size={20} />
                  </button>
                </div>
              </div>
              <div style={styles.productInfo}>
                <div style={styles.productCategory}>{product.category}</div>
                <h3 style={styles.productName}>{product.name}</h3>
                <p style={styles.productDescription}>{product.description}</p>
                <div style={styles.productRating}>
                  <Star size={16} style={{color: '#ffc107', fill: '#ffc107'}} />
                  <span style={styles.ratingText}>{product.rating}</span>
                </div>
                <div style={styles.productFooter}>
                  <div style={styles.productPrice}>${product.price}</div>
                  <button 
                    style={styles.addToCartButton}
                    onClick={() => addToCart(product)}
                  >
                    <ShoppingCart size={16} />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section style={styles.features}>
        <div style={styles.featuresGrid}>
          <div style={styles.feature}>
            <div style={styles.featureIcon}>
              <Truck size={24} />
            </div>
            <h3 style={styles.featureTitle}>Free Shipping</h3>
            <p style={styles.featureText}>Free delivery on orders over $50</p>
          </div>
          <div style={styles.feature}>
            <div style={styles.featureIcon}>
              <Shield size={24} />
            </div>
            <h3 style={styles.featureTitle}>Secure Payment</h3>
            <p style={styles.featureText}>100% secure payment processing</p>
          </div>
          <div style={styles.feature}>
            <div style={styles.featureIcon}>
              <CreditCard size={24} />
            </div>
            <h3 style={styles.featureTitle}>Easy Returns</h3>
            <p style={styles.featureText}>30-day return policy</p>
          </div>
        </div>
      </section>

      {/* Shopping Cart */}
      {showCart && (
        <div style={styles.cartOverlay} onClick={() => setShowCart(false)}>
          <div style={styles.cartPanel} onClick={(e) => e.stopPropagation()}>
            <div style={styles.cartHeader}>
              <h2 style={styles.cartTitle}>Your Cart ({totalItems})</h2>
              <button 
                style={styles.closeButton}
                onClick={() => setShowCart(false)}
              >
                <X size={20} />
              </button>
            </div>
            
            <div style={styles.cartContent}>
              {cart.length === 0 ? (
                <div style={styles.emptyCart}>
                  <ShoppingCart size={48} style={{color: '#ccc', marginBottom: '16px'}} />
                  <p style={styles.emptyCartText}>Your cart is empty</p>
                  <p style={styles.emptyCartSubtext}>Add some products to get started</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} style={styles.cartItem}>
                    <img 
                      src={item.image} 
                      alt={item.name}
                      style={styles.cartItemImage}
                    />
                    <div style={styles.cartItemDetails}>
                      <div style={styles.cartItemName}>{item.name}</div>
                      <div style={styles.cartItemPrice}>${item.price}</div>
                      <div style={styles.quantityControls}>
                        <button 
                          style={styles.quantityButton}
                          onClick={() => updateQuantity(item.id, -1)}
                        >
                          -
                        </button>
                        <span style={styles.quantityNumber}>{item.quantity}</span>
                        <button 
                          style={styles.quantityButton}
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          +
                        </button>
                        <button 
                          style={styles.removeButton}
                          onClick={() => removeFromCart(item.id)}
                        >
                          <X size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            
            {cart.length > 0 && (
              <div style={styles.cartFooter}>
                <div style={styles.cartTotal}>
                  <span>Total:</span>
                  <span>${totalPrice}</span>
                </div>
                <button style={styles.checkoutButton}>
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          <div style={styles.footerSection}>
            <h3 style={styles.footerTitle}>TECHSTORE</h3>
            <p style={styles.footerText}>Premium tech products for modern living</p>
          </div>
          
          <div style={styles.footerSection}>
            <h3 style={styles.footerTitle}>Shop</h3>
            <ul style={styles.footerLinks}>
              <li><a href="#" style={styles.footerLink}>All Products</a></li>
              <li><a href="#" style={styles.footerLink}>New Arrivals</a></li>
              <li><a href="#" style={styles.footerLink}>Best Sellers</a></li>
            </ul>
          </div>
          
          <div style={styles.footerSection}>
            <h3 style={styles.footerTitle}>Support</h3>
            <ul style={styles.footerLinks}>
              <li><a href="#" style={styles.footerLink}>Contact Us</a></li>
              <li><a href="#" style={styles.footerLink}>Shipping Info</a></li>
              <li><a href="#" style={styles.footerLink}>Returns</a></li>
            </ul>
          </div>
          
          <div style={styles.footerSection}>
            <h3 style={styles.footerTitle}>Newsletter</h3>
            <p style={styles.footerText}>Subscribe for updates</p>
            <div style={styles.newsletter}>
              <input
                type="email"
                placeholder="Your email"
                style={styles.newsletterInput}
              />
              <button style={styles.newsletterButton}>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
        <div style={styles.footerBottom}>
          <p>&copy; 2024 TECHSTORE. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    width:"100%",
    backgroundColor: '#ffffff',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  },
  header: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    padding: '20px 0',
    zIndex: 1000,
    transition: 'all 0.3s ease'
  },
  nav: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  logo: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#000'
  },
  desktopNav: {
    display: 'flex',
    gap: '32px',
    alignItems: 'center'
  },
  navLink: {
    background: 'none',
    border: 'none',
    color: '#333',
    textDecoration: 'none',
    fontSize: '16px',
    fontWeight: '500',
    cursor: 'pointer',
    padding: '8px 16px',
    borderRadius: '8px',
    transition: 'all 0.2s ease'
  },
  navLinkActive: {
    backgroundColor: 'rgba(0,0,0,0.1)',
    color: '#000'
  },
  searchBox: {
    display: 'flex',
    alignItems: 'center',
    padding: '8px 16px',
    borderRadius: '8px',
    width: '300px',
    transition: 'all 0.2s ease'
  },
  searchInput: {
    border: 'none',
    background: 'none',
    outline: 'none',
    marginLeft: '8px',
    width: '100%',
    fontSize: '14px'
  },
  actions: {
    display: 'flex',
    gap: '16px',
    alignItems: 'center'
  },
  iconButton: {
    padding: '8px',
    borderRadius: '8px',
    border: 'none',
    background: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s ease'
  },
  cartBadge: {
    position: 'absolute',
    top: '-4px',
    right: '-4px',
    backgroundColor: '#000',
    color: '#d38f8fff',
    fontSize: '12px',
    borderRadius: '50%',
    width: '18px',
    height: '18px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '600'
  },
  mobileMenu: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderBottom: '1px solid #e5e5e5',
    padding: '20px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
  },
  mobileNav: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  hero: {
    position: 'relative',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: '#fff',
    padding: '160px 20px 100px',
    textAlign: 'center',
    overflow: 'hidden'
  },
  heroContent: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '800px',
    margin: '0 auto'
  },
  heroTitle: {
    fontSize: '48px',
    fontWeight: 'bold',
    marginBottom: '16px',
    lineHeight: '1.2'
  },
  heroSubtitle: {
    fontSize: '20px',
    marginBottom: '32px',
    opacity: 0.9,
    lineHeight: '1.6'
  },
  heroButtons: {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
    flexWrap: 'wrap'
  },
  primaryButton: {
    backgroundColor: '#fff',
    color: '#333',
    padding: '12px 32px',
    borderRadius: '8px',
    border: 'none',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    transition: 'transform 0.2s ease',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    color: '#fff',
    padding: '12px 32px',
    borderRadius: '8px',
    border: '2px solid rgba(255,255,255,0.3)',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease'
  },
  heroBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at 30% 50%, rgba(120, 119, 198, 0.3) 0%, transparent 50%)',
    zIndex: 1
  },
  stats: {
    padding: '60px 20px',
    backgroundColor: '#f8f9fa'
  },
  statsGrid: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '32px',
    textAlign: 'center'
  },
  statItem: {
    padding: '20px'
  },
  statNumber: {
    fontSize: '36px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '8px'
  },
  statLabel: {
    fontSize: '16px',
    color: '#666',
    fontWeight: '500'
  },
  productsSection: {
    padding: '80px 20px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  sectionHeader: {
    textAlign: 'center',
    marginBottom: '48px'
  },
  sectionTitle: {
    fontSize: '36px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '16px'
  },
  sectionSubtitle: {
    fontSize: '18px',
    color: '#666',
    maxWidth: '600px',
    margin: '0 auto'
  },
  categoryFilters: {
    display: 'flex',
    justifyContent: 'center',
    gap: '12px',
    marginBottom: '48px',
    flexWrap: 'wrap'
  },
  categoryButton: {
    padding: '12px 24px',
    borderRadius: '25px',
    border: '1px solid #e5e5e5',
    background: 'none',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  categoryButtonActive: {
    backgroundColor: '#000',
    color: '#fff',
    borderColor: '#000'
  },
  categoryCount: {
    fontSize: '12px',
    opacity: 0.7
  },
  productsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '32px'
  },
  productCard: {
    backgroundColor: '#fff',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease'
  },
  productImageContainer: {
    position: 'relative',
    width: '100%',
    height: '240px',
    overflow: 'hidden'
  },
  productImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.3s ease'
  },
  productOverlay: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    opacity: 0,
    transition: 'opacity 0.3s ease'
  },
  wishlistButton: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    border: 'none',
    borderRadius: '50%',
    width: '40px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  productInfo: {
    padding: '24px'
  },
  productCategory: {
    fontSize: '12px',
    color: '#666',
    textTransform: 'uppercase',
    fontWeight: '600',
    marginBottom: '8px'
  },
  productName: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '8px',
    lineHeight: '1.4'
  },
  productDescription: {
    fontSize: '14px',
    color: '#666',
    marginBottom: '12px',
    lineHeight: '1.5'
  },
  productRating: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    marginBottom: '16px'
  },
  ratingText: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#333'
  },
  productFooter: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  productPrice: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#333'
  },
  addToCartButton: {
    padding: '10px 16px',
    backgroundColor: '#000',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    transition: 'background-color 0.2s ease'
  },
  features: {
    padding: '80px 20px',
    backgroundColor: '#f8f9fa'
  },
  featuresGrid: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '40px'
  },
  feature: {
    textAlign: 'center',
    padding: '40px 24px',
    backgroundColor: '#fff',
    borderRadius: '16px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.06)'
  },
  featureIcon: {
    backgroundColor: '#000',
    color: '#fff',
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 20px'
  },
  featureTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '12px'
  },
  featureText: {
    fontSize: '16px',
    color: '#666',
    lineHeight: '1.6'
  },
  cartOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: 2000,
    display: 'flex',
    justifyContent: 'flex-end'
  },
  cartPanel: {
    width: '100%',
    maxWidth: '400px',
    backgroundColor: '#fff',
    height: '100%',
    display: 'flex',
    flexDirection: 'column'
  },
  cartHeader: {
    padding: '24px',
    borderBottom: '1px solid #e5e5e5',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  cartTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#333'
  },
  closeButton: {
    padding: '8px',
    border: 'none',
    background: 'none',
    cursor: 'pointer',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  cartContent: {
    flex: 1,
    padding: '24px',
    overflowY: 'auto'
  },
  emptyCart: {
    textAlign: 'center',
    padding: '60px 20px'
  },
  emptyCartText: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '8px'
  },
  emptyCartSubtext: {
    fontSize: '14px',
    color: '#666'
  },
  cartItem: {
    display: 'flex',
    gap: '16px',
    padding: '16px',
    border: '1px solid #e5e5e5',
    borderRadius: '12px',
    marginBottom: '12px'
  },
  cartItemImage: {
    width: '80px',
    height: '80px',
    objectFit: 'cover',
    borderRadius: '8px'
  },
  cartItemDetails: {
    flex: 1
  },
  cartItemName: {
    fontWeight: '600',
    color: '#333',
    marginBottom: '4px'
  },
  cartItemPrice: {
    color: '#666',
    marginBottom: '12px',
    fontSize: '16px',
    fontWeight: '500'
  },
  quantityControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  quantityButton: {
    width: '32px',
    height: '32px',
    border: '1px solid #e5e5e5',
    background: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '16px',
    fontWeight: '500'
  },
  quantityNumber: {
    minWidth: '20px',
    textAlign: 'center',
    fontWeight: '600'
  },
  removeButton: {
    width: '32px',
    height: '32px',
    border: '1px solid #e5e5e5',
    background: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#ff4444'
  },
  cartFooter: {
    padding: '24px',
    borderTop: '1px solid #e5e5e5'
  },
  cartTotal: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#333'
  },
  checkoutButton: {
    width: '100%',
    padding: '16px',
    backgroundColor: '#000',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer'
  },
  footer: {
    backgroundColor: '#000',
    color: '#fff',
    padding: '60px 20px 20px'
  },
  footerContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '40px',
    marginBottom: '40px'
  },
  footerSection: {
    marginBottom: '24px'
  },
  footerTitle: {
    fontSize: '18px',
    fontWeight: '600',
    marginBottom: '16px'
  },
  footerText: {
    color: '#ccc',
    lineHeight: '1.6',
    marginBottom: '16px'
  },
  footerLinks: {
    listStyle: 'none',
    padding: 0
  },
  footerLink: {
    color: '#ccc',
    textDecoration: 'none',
    marginBottom: '8px',
    display: 'block',
    transition: 'color 0.2s ease'
  },
  newsletter: {
    display: 'flex',
    gap: '8px',
    marginTop: '12px'
  },
  newsletterInput: {
    flex: 1,
    padding: '12px 16px',
    borderRadius: '8px',
    border: '1px solid #333',
    backgroundColor: 'transparent',
    color: '#fff',
    outline: 'none'
  },
  newsletterButton: {
    padding: '12px 16px',
    backgroundColor: '#fff',
    color: '#000',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  footerBottom: {
    borderTop: '1px solid #333',
    paddingTop: '20px',
    textAlign: 'center',
    color: '#ccc'
  }
};