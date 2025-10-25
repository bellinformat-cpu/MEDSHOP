import React, { useState } from 'react';
import { CartItem } from '../types';
import { TMoneyIcon, MoovMoneyIcon } from './Icons';

interface PaymentPageProps {
  cartItems: CartItem[];
  total: number;
  onBack: () => void;
  onConfirmPayment: () => void;
}

type PaymentMethod = 'TMONEY' | 'MOOVMONEY';

const PaymentPage: React.FC<PaymentPageProps> = ({ cartItems, total, onBack, onConfirmPayment }) => {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('TMONEY');
  const [phoneNumber, setPhoneNumber] = useState('');

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically integrate with a payment gateway
    console.log(`Processing payment of ${total.toFixed(2)} FCFA via ${selectedMethod} for number ${phoneNumber}`);
    onConfirmPayment();
  };

  const handleSelectMethod = (method: PaymentMethod) => {
    if (selectedMethod !== method) {
      setSelectedMethod(method);
      setPhoneNumber('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">
      <button onClick={onBack} className="text-teal-600 hover:text-teal-800 font-semibold mb-6">&larr; Back to Shop</button>
      <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-4">Checkout</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Order Summary */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Order Summary</h3>
          <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
            {cartItems.map(item => (
              <div key={item.id} className="flex justify-between items-start">
                <div className="flex items-start space-x-3">
                    <img src={item.imageUrl} alt={item.name} className="w-12 h-12 rounded-md object-cover"/>
                    <div>
                        <p className="font-medium text-gray-700">{item.name}</p>
                        <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                    </div>
                </div>
                <p className="font-medium text-gray-800">{(item.price * item.quantity).toFixed(2)} FCFA</p>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t-2 border-dashed">
            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>
              <span>{total.toFixed(2)} FCFA</span>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Payment Method</h3>
          <form onSubmit={handlePayment}>
            <div className="space-y-4">
              <div
                onClick={() => handleSelectMethod('TMONEY')}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all flex items-center space-x-4 ${selectedMethod === 'TMONEY' ? 'border-teal-500 bg-teal-50' : 'border-gray-200 hover:border-gray-300'}`}
              >
                <TMoneyIcon className="w-12 h-auto flex-shrink-0" />
                <div>
                    <p className="font-bold text-lg">TMONEY</p>
                    <p className="text-sm text-gray-500">Pay with your TMONEY account.</p>
                </div>
              </div>
              <div
                onClick={() => handleSelectMethod('MOOVMONEY')}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all flex items-center space-x-4 ${selectedMethod === 'MOOVMONEY' ? 'border-teal-500 bg-teal-50' : 'border-gray-200 hover:border-gray-300'}`}
              >
                <MoovMoneyIcon className="w-12 h-auto flex-shrink-0" />
                <div>
                    <p className="font-bold text-lg">MOOV MONEY</p>
                    <p className="text-sm text-gray-500">Pay with your MOOV MONEY account.</p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number for {selectedMethod}
              </label>
              <input
                type="tel"
                id="phone"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="Enter your phone number"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500"
              />
            </div>
            
            <button
              type="submit"
              className="mt-8 w-full py-3 bg-teal-600 text-white font-semibold rounded-lg shadow-md hover:bg-teal-700 transition-colors disabled:bg-gray-400"
              disabled={!phoneNumber}
            >
              Confirm Payment of {total.toFixed(2)} FCFA
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
