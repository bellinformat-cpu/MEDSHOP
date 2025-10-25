import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import ProductList from './components/ProductList';
import CartView from './components/CartView';
import PaymentPage from './components/PaymentPage';
import AdminPage from './components/AdminPage';
import AuthPage from './components/AuthPage';
import ServicesPage from './components/ServicesPage';
import { Product, CartItem, User } from './types';
import { PRODUCTS } from './constants';

export type View = 'products' | 'dresses' | 'trousers' | 'shoes' | 'services' | 'payment' | 'confirmation' | 'admin';

function App() {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentView, setCurrentView] = useState<View>('products');
  const [searchQuery, setSearchQuery] = useState('');

  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const cartItemCount = useMemo(() => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  }, [cart]);

  const cartTotal = useMemo(() => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [cart]);
  
  const categoryFilteredProducts = useMemo(() => {
    switch (currentView) {
      case 'dresses':
        return products.filter(p => p.category === 'Dresses');
      case 'trousers':
        return products.filter(p => p.category === 'Trousers');
      case 'shoes':
        return products.filter(p => p.category === 'Shoes');
      case 'products':
      default:
        return products;
    }
  }, [currentView, products]);

  const filteredProducts = useMemo(() => {
    if (!searchQuery) {
      return categoryFilteredProducts;
    }
    return categoryFilteredProducts.filter(product =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, categoryFilteredProducts]);

  const handleAddToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveFromCart(productId);
    } else {
      setCart(prevCart =>
        prevCart.map(item =>
          item.id === productId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const handleRemoveFromCart = (productId: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setCurrentView('payment');
  };

  const handleConfirmPayment = () => {
    setCart([]);
    setCurrentView('confirmation');
  };

  const handleBackToShop = () => {
    setCurrentView('products');
    setSearchQuery('');
  };

  const handleNavigate = (view: View) => {
    setCurrentView(view);
    setIsCartOpen(false);
    if (view !== 'admin' && view !== 'payment' && view !== 'confirmation') {
      setSearchQuery('');
    }
  };
  
  const handleAddProduct = (newProductData: Omit<Product, 'id'>) => {
    setProducts(prev => [...prev, { ...newProductData, id: Date.now() }]);
  };

  const handleUpdateProduct = (updatedProduct: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };
  
  const handleDeleteProduct = (productId: number) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
  };
  
  const handleSignUp = (newUser: User): boolean => {
    if (users.find(u => u.email === newUser.email)) {
      alert('An account with this email already exists.');
      return false;
    }
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    return true;
  };

  const handleSignIn = (credentials: User): boolean => {
    const user = users.find(u => u.email === credentials.email && u.password === credentials.password);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    alert('Invalid email or password.');
    return false;
  };
  
  const handleSignOut = () => {
    setCurrentUser(null);
    setCart([]);
    setIsCartOpen(false);
    setCurrentView('products');
    setSearchQuery('');
  };

  if (!currentUser) {
    return <AuthPage onSignIn={handleSignIn} onSignUp={handleSignUp} />;
  }

  const ConfirmationPage = () => (
    <div className="flex flex-col items-center justify-center h-[calc(100vh-80px)] text-center p-4">
      <h2 className="text-3xl font-bold text-teal-600 mb-4">Thank You!</h2>
      <p className="text-lg text-gray-700 mb-6">Your order has been placed successfully.</p>
      <button
        onClick={handleBackToShop}
        className="px-8 py-3 bg-teal-600 text-white font-semibold rounded-lg shadow-md hover:bg-teal-700 transition-colors"
      >
        Continue Shopping
      </button>
    </div>
  );
  
  const renderView = () => {
    const titles: { [key in View]?: string } = {
        products: 'Our Products',
        dresses: 'Dresses',
        trousers: 'Trousers',
        shoes: 'Shoes',
    };
    
    switch (currentView) {
      case 'products':
      case 'dresses':
      case 'trousers':
      case 'shoes':
        return <ProductList products={filteredProducts} onAddToCart={handleAddToCart} title={titles[currentView]!} />;
      case 'services':
        return <ServicesPage />;
      case 'payment':
        return <PaymentPage cartItems={cart} total={cartTotal} onBack={handleBackToShop} onConfirmPayment={handleConfirmPayment} />;
      case 'confirmation':
        return <ConfirmationPage />;
      case 'admin':
        return <AdminPage products={products} onAddProduct={handleAddProduct} onUpdateProduct={handleUpdateProduct} onDeleteProduct={handleDeleteProduct} />;
      default:
        return <ProductList products={filteredProducts} onAddToCart={handleAddToCart} title="Our Products" />;
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        cartItemCount={cartItemCount}
        onCartClick={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onNavigate={handleNavigate}
        currentUser={currentUser}
        onSignOut={handleSignOut}
      />
      <main className="container mx-auto p-4 md:p-8">
        {renderView()}
      </main>
      <CartView
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onCheckout={handleCheckout}
        total={cartTotal}
      />
    </div>
  );
}

export default App;