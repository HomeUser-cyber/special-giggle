import { useState } from "react";
import { motion } from "framer-motion";

export default function BusinessWebsite() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const products = [
    { id: 1, name: "Starter Package", price: 49, desc: "Perfect for small projects" },
    { id: 2, name: "Professional Package", price: 99, desc: "Best for growing businesses" },
    { id: 3, name: "Premium Package", price: 199, desc: "Full service solution" },
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Navbar */}
      <header className="flex items-center justify-between px-8 py-4 bg-white shadow-sm sticky top-0 z-50">
        <h1 className="text-xl font-bold">YourBrand</h1>
        <nav className="space-x-6 text-sm font-medium hidden md:block">
          <a href="#services" className="hover:text-blue-600">Services</a>
          <a href="#portfolio" className="hover:text-blue-600">Portfolio</a>
          <a href="#pricing" className="hover:text-blue-600">Pricing</a>
          <a href="#shop" className="hover:text-blue-600">Shop</a>
          <a href="#contact" className="hover:text-blue-600">Contact</a>
        </nav>
        <button
          onClick={() => setCartOpen(true)}
          className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold"
        >
          Cart ({cart.length})
        </button>
      </header>

      {/* Hero */}
      <section className="px-6 py-24 text-center bg-gradient-to-b from-white to-gray-100">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold mb-6"
        >
          Grow Your Business Online
        </motion.h2>
        <p className="max-w-2xl mx-auto text-lg text-gray-600 mb-8">
          Professional services, stunning portfolio, and powerful digital
          products — all in one place.
        </p>
        <button className="px-8 py-3 rounded-2xl bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 transition">
          Work With Us
        </button>
      </section>

      {/* Services */}
      <section id="services" className="px-6 py-20 bg-white">
        <h3 className="text-3xl font-bold text-center mb-12">Services</h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <ServiceCard title="Web Design" text="Modern responsive websites tailored to your brand." />
          <ServiceCard title="Branding" text="Logos, identity systems, and visual direction." />
          <ServiceCard title="Marketing" text="SEO, ads, and growth strategies that convert." />
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="px-6 py-20">
        <h3 className="text-3xl font-bold text-center mb-12">Portfolio</h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="rounded-2xl overflow-hidden shadow bg-white">
              <div className="h-48 bg-gray-200" />
              <div className="p-6">
                <h4 className="font-semibold mb-2">Project {item}</h4>
                <p className="text-gray-600 text-sm">Short description of the work.</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="px-6 py-20 bg-white">
        <h3 className="text-3xl font-bold text-center mb-12">Pricing</h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <PricingCard name="Basic" price="49" features={["1 Project", "Email Support", "Basic Design"]} />
          <PricingCard name="Pro" price="99" features={["5 Projects", "Priority Support", "Custom Design"]} />
          <PricingCard name="Enterprise" price="199" features={["Unlimited", "24/7 Support", "Full Service"]} />
        </div>
      </section>

      {/* Shop */}
      <section id="shop" className="px-6 py-20">
        <h3 className="text-3xl font-bold text-center mb-12">Shop</h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} addToCart={addToCart} />
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-20 max-w-xl mx-auto text-center">
        <h3 className="text-3xl font-bold mb-6">Contact</h3>
        <p className="text-gray-600 mb-8">Let’s work together.</p>
        <button className="px-8 py-3 rounded-2xl border border-gray-300 hover:border-gray-400 transition">
          Send Message
        </button>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} YourBrand. All rights reserved.
      </footer>

      {/* Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 bg-black/40 flex justify-end z-50">
          <div className="w-80 bg-white h-full p-6 shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <h4 className="font-semibold">Your Cart</h4>
              <button onClick={() => setCartOpen(false)}>✕</button>
            </div>

            {cart.length === 0 && <p className="text-gray-500">Cart is empty</p>}

            <div className="space-y-4">
              {cart.map((item, index) => (
                <div key={index} className="flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium">{item.name}</p>
                    <p className="text-xs text-gray-500">${item.price}</p>
                  </div>
                  <button
                    onClick={() => removeFromCart(index)}
                    className="text-xs text-red-500"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t pt-4">
              <p className="font-semibold">Total: ${total}</p>
              <button className="w-full mt-4 py-3 rounded-xl bg-blue-600 text-white font-semibold">
                Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ServiceCard({ title, text }) {
  return (
    <div className="p-8 rounded-2xl shadow-sm border bg-gray-50 text-center">
      <h4 className="text-xl font-semibold mb-3">{title}</h4>
      <p className="text-gray-600">{text}</p>
    </div>
  );
}

function PricingCard({ name, price, features }) {
  return (
    <div className="p-8 rounded-2xl shadow-sm border bg-gray-50 text-center">
      <h4 className="text-xl font-semibold mb-2">{name}</h4>
      <p className="text-3xl font-bold mb-4">${price}</p>
      <ul className="text-gray-600 space-y-2 mb-6">
        {features.map((f, i) => (
          <li key={i}>{f}</li>
        ))}
      </ul>
      <button className="px-6 py-2 rounded-xl bg-blue-600 text-white">
        Choose Plan
      </button>
    </div>
  );
}

function ProductCard({ product, addToCart }) {
  return (
    <div className="p-8 rounded-2xl shadow-sm border bg-white">
      <div className="h-40 bg-gray-200 rounded-xl mb-4" />
      <h4 className="font-semibold">{product.name}</h4>
      <p className="text-sm text-gray-600 mb-2">{product.desc}</p>
      <div className="flex justify-between items-center mt-4">
        <span className="font-semibold">${product.price}</span>
        <button
          onClick={() => addToCart(product)}
          className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
