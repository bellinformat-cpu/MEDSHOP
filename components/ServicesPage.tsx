import React, { useState } from 'react';
import { TMoneyIcon, MoovMoneyIcon } from './Icons';

type PaymentMethod = 'TMONEY' | 'MOOVMONEY';

const ServicesPage: React.FC = () => {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('TMONEY');
  const [senderPhone, setSenderPhone] = useState('');
  const [recipientPhone, setRecipientPhone] = useState('');
  const [amount, setAmount] = useState('');
  const [transferSuccess, setTransferSuccess] = useState(false);

  const handleSelectMethod = (method: PaymentMethod) => {
    setSelectedMethod(method);
  };

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(`Transferring ${amount} FCFA from ${senderPhone} to ${recipientPhone} via ${selectedMethod}`);
    setTransferSuccess(true);
    setSenderPhone('');
    setRecipientPhone('');
    setAmount('');
    setTimeout(() => setTransferSuccess(false), 5000); // Hide message after 5 seconds
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-4">Our Services</h2>

      {/* Credit Transfer Section */}
      <div className="mb-12">
          <h3 className="text-2xl font-semibold text-teal-600 mb-4">Credit Transfer Service</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            Easily transfer credit from one account to another using your preferred mobile money service. This service is fast, secure, and available 24/7.
          </p>
          
          <form onSubmit={handleTransfer} className="bg-gray-50 p-6 rounded-lg border">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               {/* Payment Method Selection */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Transfer Method</label>
                  <div className="flex space-x-4">
                      <div
                          onClick={() => handleSelectMethod('TMONEY')}
                          className={`flex-1 p-3 border-2 rounded-lg cursor-pointer transition-all flex items-center space-x-3 ${selectedMethod === 'TMONEY' ? 'border-teal-500 bg-teal-50' : 'border-gray-200 hover:border-gray-300'}`}
                      >
                          <TMoneyIcon className="w-10 h-auto flex-shrink-0" />
                          <p className="font-bold">TMONEY</p>
                      </div>
                      <div
                          onClick={() => handleSelectMethod('MOOVMONEY')}
                          className={`flex-1 p-3 border-2 rounded-lg cursor-pointer transition-all flex items-center space-x-3 ${selectedMethod === 'MOOVMONEY' ? 'border-teal-500 bg-teal-50' : 'border-gray-200 hover:border-gray-300'}`}
                      >
                          <MoovMoneyIcon className="w-10 h-auto flex-shrink-0" />
                          <p className="font-bold">MOOV MONEY</p>
                      </div>
                  </div>
               </div>

                {/* Amount */}
                <div>
                    <label htmlFor="amount" className="block text-sm font-medium text-gray-700">Amount (FCFA)</label>
                    <input
                        type="number"
                        id="amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="e.g., 5000"
                        required
                        min="1"
                        className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500"
                    />
                </div>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Sender's Number */}
                <div>
                    <label htmlFor="senderPhone" className="block text-sm font-medium text-gray-700">Your Phone Number</label>
                    <input
                        type="tel"
                        id="senderPhone"
                        value={senderPhone}
                        onChange={(e) => setSenderPhone(e.target.value)}
                        placeholder="Sender's number"
                        required
                        className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500"
                    />
                </div>

                {/* Recipient's Number */}
                <div>
                    <label htmlFor="recipientPhone" className="block text-sm font-medium text-gray-700">Recipient's Phone Number</label>
                    <input
                        type="tel"
                        id="recipientPhone"
                        value={recipientPhone}
                        onChange={(e) => setRecipientPhone(e.target.value)}
                        placeholder="Recipient's number"
                        required
                        className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500"
                    />
                </div>
            </div>
            
            <div className="mt-6">
                <button
                    type="submit"
                    className="w-full py-3 bg-teal-600 text-white font-semibold rounded-lg shadow-md hover:bg-teal-700 transition-colors disabled:bg-gray-400"
                    disabled={!senderPhone || !recipientPhone || !amount}
                >
                    Transfer Credit
                </button>
            </div>
             {transferSuccess && (
                <div className="mt-4 text-center p-3 bg-green-100 text-green-800 rounded-lg">
                    Credit transfer initiated successfully!
                </div>
            )}
          </form>
      </div>

      <div className="space-y-8">
        <div>
          <h3 className="text-2xl font-semibold text-teal-600 mb-2">Personal Shopping</h3>
          <p className="text-gray-700 leading-relaxed">
            Not sure what to wear? Our expert stylists are here to help you find the perfect outfit for any occasion.
            We'll work with your personal style, budget, and preferences to curate a collection of items you'll love.
            Book a one-on-one session with our team today!
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-teal-600 mb-2">Custom Tailoring & Alterations</h3>
          <p className="text-gray-700 leading-relaxed">
            The perfect fit makes all the difference. We offer professional tailoring and alteration services for any
            garment purchased at MEDSHOP. From simple hemming to complex adjustments, our skilled tailors ensure your
            clothes fit you perfectly.
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-teal-600 mb-2">Style Consultation</h3>
          <p className="text-gray-700 leading-relaxed">
            Refresh your wardrobe and redefine your style. Our style consultants can help you understand what works best
            for your body type and lifestyle. We'll provide you with tips, tricks, and guidance to build a versatile and
            fashionable wardrobe that makes you feel confident every day.
          </p>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t text-center">
        <p className="text-lg font-semibold text-gray-800">Interested in our other services?</p>
        <p className="text-gray-600 mt-2">Contact us at <a href="mailto:services@medshop.com" className="text-teal-600 hover:underline">services@medshop.com</a> to learn more or to book an appointment.</p>
      </div>
    </div>
  );
};

export default ServicesPage;
