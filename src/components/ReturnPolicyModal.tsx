import React from 'react';
import { X, Package, Clock, Shield, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';

interface ReturnPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ReturnPolicyModal: React.FC<ReturnPolicyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const policies = [
    {
      icon: Clock,
      title: '3-Day Return Window',
      description: 'Return or exchange items within 3 days of delivery',
      color: 'text-blue-600'
    },
    {
      icon: Package,
      title: 'Original Condition',
      description: 'Items must be unused, unwashed, and in original packaging',
      color: 'text-green-600'
    },
    {
      icon: Shield,
      title: 'Quality Guarantee',
      description: 'Full refund for defective or damaged items',
      color: 'text-purple-600'
    },
    {
      icon: RefreshCw,
      title: 'Easy Exchange',
      description: 'Free size/color exchanges for the same product',
      color: 'text-amber-600'
    }
  ];

  const steps = [
    'Contact us via WhatsApp with your order details',
    'Send photos of the item (if damaged/defective)',
    'Pack the item in original packaging',
    'We arrange pickup or provide return address',
    'Refund processed within 5-7 business days'
  ];

  const nonReturnable = [
    'Intimate apparel and undergarments',
    'Customized or personalized items',
    'Items damaged by misuse',
    'Products without original tags',
    'Items returned after 30 days'
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200 sticky top-0 bg-white rounded-t-2xl">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-gradient-to-r from-primary to-secondary rounded-xl flex items-center justify-center mr-3">
              <RefreshCw className="h-5 w-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Return & Exchange Policy</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-300"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          {/* Policy Overview */}
          <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-6 border border-primary/10">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <CheckCircle className="h-6 w-6 text-green-600 mr-2" />
              Return Policy
            </h3>
            <p className="text-gray-700 leading-relaxed">
              To ensure a smooth and fair return process, we require customers to record a video during the unboxing of their parcel. This video proof is essential to verify any claims of damage or incorrect products.
            </p>
          </div>

          {/* Return Process Steps */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-6">If you receive a damaged item or the wrong product:</h3>
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <ol className="space-y-4">
                <li className="flex items-start">
                  <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary text-white rounded-full flex items-center justify-center text-sm font-bold mr-4 flex-shrink-0">
                    1
                  </div>
                  <p className="text-gray-700 pt-1">Record a clear video of the entire unboxing process, showing the package condition and the product inside.</p>
                </li>
                <li className="flex items-start">
                  <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary text-white rounded-full flex items-center justify-center text-sm font-bold mr-4 flex-shrink-0">
                    2
                  </div>
                  <p className="text-gray-700 pt-1">Contact our customer support within 24 hours of delivery and share the video along with your order details.</p>
                </li>
                <li className="flex items-start">
                  <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary text-white rounded-full flex items-center justify-center text-sm font-bold mr-4 flex-shrink-0">
                    3
                  </div>
                  <p className="text-gray-700 pt-1">Upon verification, we will arrange for a return, refund, or exchange based on your preference.</p>
                </li>
              </ol>
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-800 text-sm">
                  <strong>Please note:</strong> Returns or refunds without video evidence cannot be processed, as video proof helps us ensure the claim's authenticity and improves service quality.
                </p>
              </div>
              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-blue-800 text-sm font-medium">
                  Thank you for your cooperation and understanding!
                </p>
              </div>
            </div>
          </div>

          {/* Key Policies - Updated */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-6">Key Policies</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {policies.map((policy, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6 border border-gray-100 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start">
                    <div className={`w-12 h-12 bg-white rounded-xl flex items-center justify-center mr-4 shadow-sm ${policy.color}`}>
                      <policy.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">{policy.title}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">{policy.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Video Recording Requirements - Updated */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <AlertCircle className="h-6 w-6 text-amber-600 mr-2" />
              Video Recording Requirements
            </h3>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
              <div className="mb-4">
                <h4 className="font-bold text-amber-800 mb-2">Video Recording Requirements:</h4>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-center text-amber-800">
                    <div className="w-2 h-2 bg-amber-600 rounded-full mr-3"></div>
                    Record the entire unboxing process without cuts or edits
                  </li>
                  <li className="flex items-center text-amber-800">
                    <div className="w-2 h-2 bg-amber-600 rounded-full mr-3"></div>
                    Show the package condition before opening
                  </li>
                  <li className="flex items-center text-amber-800">
                    <div className="w-2 h-2 bg-amber-600 rounded-full mr-3"></div>
                    Clearly show the product and any damage/issues
                  </li>
                  <li className="flex items-center text-amber-800">
                    <div className="w-2 h-2 bg-amber-600 rounded-full mr-3"></div>
                    Contact support within 24 hours of delivery
                  </li>
                </ul>
              </div>
              <h4 className="font-bold text-amber-800 mb-2">Non-Returnable Items:</h4>
              <ul className="space-y-2">
                {nonReturnable.map((item, index) => (
                  <li key={index} className="flex items-center text-amber-800">
                    <div className="w-2 h-2 bg-amber-600 rounded-full mr-3"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Key Policies */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-6">Key Policies</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {policies.map((policy, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6 border border-gray-100 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start">
                    <div className={`w-12 h-12 bg-white rounded-xl flex items-center justify-center mr-4 shadow-sm ${policy.color}`}>
                      <policy.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">{policy.title}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">{policy.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Return Process */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-6">Return Process</h3>
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
                <p className="text-amber-800 font-medium text-sm">
                  <strong>Important:</strong> Video recording during unboxing is mandatory for all return claims.
                </p>
              </div>
              <ol className="space-y-4">
                <li className="flex items-start">
                  <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary text-white rounded-full flex items-center justify-center text-sm font-bold mr-4 flex-shrink-0">
                    1
                  </div>
                  <p className="text-gray-700 pt-1">Record a clear video of the entire unboxing process, showing the package condition and the product inside.</p>
                </li>
                <li className="flex items-start">
                  <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary text-white rounded-full flex items-center justify-center text-sm font-bold mr-4 flex-shrink-0">
                    2
                  </div>
                  <p className="text-gray-700 pt-1">Contact our customer support within 24 hours of delivery and share the video along with your order details.</p>
                </li>
                <li className="flex items-start">
                  <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary text-white rounded-full flex items-center justify-center text-sm font-bold mr-4 flex-shrink-0">
                    3
                  </div>
                  <p className="text-gray-700 pt-1">Upon verification, we will arrange for a return, refund, or exchange based on your preference.</p>
                </li>
              </ol>
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-800 text-sm">
                  <strong>Please note:</strong> Returns or refunds without video evidence cannot be processed, as video proof helps us ensure the claim's authenticity and improves service quality.
                </p>
              </div>
            </div>
          </div>

          {/* Non-Returnable Items */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <AlertCircle className="h-6 w-6 text-amber-600 mr-2" />
              Important Requirements
            </h3>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
              <div className="mb-4">
                <h4 className="font-bold text-amber-800 mb-2">Video Recording Requirements:</h4>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-center text-amber-800">
                    <div className="w-2 h-2 bg-amber-600 rounded-full mr-3"></div>
                    Record the entire unboxing process without cuts or edits
                  </li>
                  <li className="flex items-center text-amber-800">
                    <div className="w-2 h-2 bg-amber-600 rounded-full mr-3"></div>
                    Show the package condition before opening
                  </li>
                  <li className="flex items-center text-amber-800">
                    <div className="w-2 h-2 bg-amber-600 rounded-full mr-3"></div>
                    Clearly show the product and any damage/issues
                  </li>
                  <li className="flex items-center text-amber-800">
                    <div className="w-2 h-2 bg-amber-600 rounded-full mr-3"></div>
                    Contact support within 24 hours of delivery
                  </li>
                </ul>
              </div>
              <h4 className="font-bold text-amber-800 mb-2">Non-Returnable Items:</h4>
              <ul className="space-y-2">
                {nonReturnable.map((item, index) => (
                  <li key={index} className="flex items-center text-amber-800">
                    <div className="w-2 h-2 bg-amber-600 rounded-full mr-3"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact for Returns */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-8">
            <div className="text-center">
              <h3 className="text-xl font-bold text-green-800 mb-4">Need to Return or Exchange?</h3>
              <p className="text-green-700 mb-6">
                Contact our support team on WhatsApp for instant assistance with returns and exchanges. Remember to have your unboxing video ready!
              </p>
              <button
                onClick={() => {
                  const message = "Hi! I need help with a return/exchange for my recent order. I have recorded the unboxing video as required.";
                  const whatsappUrl = `https://wa.me/919900731610?text=${encodeURIComponent(message)}`;
                  window.open(whatsappUrl, '_blank');
                }}
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 flex items-center mx-auto"
              >
                <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
                Contact Support
              </button>
            </div>
          </div>

          {/* Important Notes */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h4 className="font-bold text-blue-800 mb-3 flex items-center">
              <Shield className="h-5 w-5 mr-2" />
              Important Notes
            </h4>
            <ul className="space-y-2 text-blue-700 text-sm">
              <li>• Video proof of unboxing is mandatory for all return claims</li>
              <li>• Claims must be reported within 24 hours of delivery</li>
              <li>• Return shipping is free for defective/damaged items (with video proof)</li>
              <li>• Customer pays return shipping for size/color exchanges</li>
              <li>• Refunds are processed to the original payment method</li>
              <li>• Exchange items are subject to availability</li>
              <li>• All returns require video verification before approval</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReturnPolicyModal;