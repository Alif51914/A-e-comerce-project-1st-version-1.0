'use client';
import { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [totalDiscount, setTotalDiscount] = useState(0);

  // লোকাল স্টোরেজ থেকে কার্ট ডাটা লোড করুন (কার্টের জন্য localStorage ঠিক আছে)
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  // কার্ট আপডেট হলে লোকাল স্টোরেজে সেভ করুন
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));

    // টোটাল আইটেম, প্রাইস এবং ডিসকাউন্ট ক্যালকুলেট করুন
    const items = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    // ✅ ডিসকাউন্টেড প্রাইস সহ হিসাব
    const price = cartItems.reduce((sum, item) => {
      const itemPrice = item.discountPrice && item.discountPrice < item.price
        ? item.discountPrice
        : item.price;
      return sum + (itemPrice * item.quantity);
    }, 0);

    const originalPrice = cartItems.reduce((sum, item) => {
      return sum + (item.price * item.quantity);
    }, 0);

    setTotalItems(items);
    setTotalPrice(price);
    setTotalDiscount(originalPrice - price);
  }, [cartItems]);

  // আইটেমের ইউনিক আইডি পাওয়ার ফাংশন
  const getItemId = (item) => {
    return item.id || item._id;
  };

  // কার্টে আইটেম যোগ করুন
  const addToCart = (product, quantity = 1) => {
    const productId = getItemId(product);

    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => getItemId(item) === productId);

      if (existingItem) {
        return prevItems.map(item =>
          getItemId(item) === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // ✅ ডিসকাউন্ট ইনফো সহ কার্টে যোগ
        return [...prevItems, {
          ...product,
          id: productId,
          quantity,
          discountPrice: product.discountPrice || null,
          discountType: product.discountType || null,
          discountValue: product.discountValue || 0,
        }];
      }
    });
  };

  // কার্ট থেকে আইটেম রিমুভ করুন
  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => {
      const itemId = getItemId(item);
      return itemId !== productId && itemId !== productId.toString();
    }));
  };

  // আইটেমের কোয়ান্টিটি আপডেট করুন
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems(prevItems =>
      prevItems.map(item => {
        const itemId = getItemId(item);
        return itemId === productId || itemId === productId.toString()
          ? { ...item, quantity: newQuantity }
          : item;
      })
    );
  };

  // কার্ট ক্লিয়ার করুন
  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      totalItems,
      totalPrice,
      totalDiscount,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}