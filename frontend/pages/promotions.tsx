import { useState, useEffect } from 'react';
import Head from 'next/head';
import api from '../lib/api';

interface Promotion {
  id: number;
  title: string;
  description: string;
  discount_percent?: number;
  code?: string;
  expires_at?: string;
}

export default function Promotions() {
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPromotions();
  }, []);

  const fetchPromotions = async () => {
    try {
      const response = await api.get('/promotions');
      setPromotions(response.data);
    } catch (err) {
      console.error('Failed to load promotions', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Promotions - BrendaCakes</title>
      </Head>

      <div className="min-h-screen bg-cream">
        <div className="container mx-auto px-6 py-20">
          <h1 className="font-playfair text-5xl font-black text-center mb-4 bg-gradient-to-r from-candy-pink to-lavender bg-clip-text text-transparent">
            Special Offers
          </h1>
          <p className="text-center text-gray-600 mb-12 italic">Sweet savings for sweet celebrations</p>

          {loading ? (
            <div className="text-center py-20">
              <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-candy-pink mx-auto"></div>
            </div>
          ) : promotions.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl shadow-lg max-w-2xl mx-auto p-12">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="font-playfair text-2xl font-bold mb-4">Check Back Soon!</h2>
              <p className="text-gray-600">New promotions coming your way. Follow us on social media to stay updated!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {promotions.map((promo) => (
                <div key={promo.id} className="bg-white rounded-2xl shadow-xl p-8 border-2 border-pink-100 hover:border-candy-pink transition">
                  <h3 className="font-playfair text-2xl font-black text-candy-pink mb-3">{promo.title}</h3>
                  <p className="text-gray-700 mb-4">{promo.description}</p>
                  
                  {promo.discount_percent && (
                    <div className="inline-block bg-gradient-to-r from-gold to-deep-gold text-white font-bold px-6 py-2 rounded-full mb-3">
                      {promo.discount_percent}% OFF
                    </div>
                  )}
                  
                  {promo.code && (
                    <div className="bg-cream p-4 rounded-lg border-2 border-dashed border-deep-gold">
                      <p className="text-sm text-gray-600 mb-1">Promo Code:</p>
                      <p className="font-mono font-bold text-xl text-deep-gold">{promo.code}</p>
                    </div>
                  )}
                  
                  {promo.expires_at && (
                    <p className="text-sm text-gray-500 mt-4">
                      Expires: {new Date(promo.expires_at).toLocaleDateString()}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
