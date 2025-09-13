import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Sprout, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                <Sprout className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold hindi-text">AgroAI</span>
            </div>
            <p className="text-gray-300 mb-4 hindi-text">
              झारखंड के किसानों के लिए AI-संचालित कृषि मंच। बेहतर फसल, बेहतर जीवन।
            </p>
            <p className="text-gray-300 mb-4">
              AI-powered agricultural platform for Jharkhand farmers. Better crops, better life.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('features')}</h3>
            <ul className="space-y-2">
              <li>
                <a href="/recommend" className="text-gray-300 hover:text-white transition-colors duration-200">
                  {t('recommend')}
                </a>
              </li>
              <li>
                <a href="/disease" className="text-gray-300 hover:text-white transition-colors duration-200">
                  {t('disease')}
                </a>
              </li>
              <li>
                <a href="/marketplace" className="text-gray-300 hover:text-white transition-colors duration-200">
                  {t('marketplace')}
                </a>
              </li>
              <li>
                <a href="/articles" className="text-gray-300 hover:text-white transition-colors duration-200">
                  {t('articles')}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">संपर्क / Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-green-400" />
                <span className="text-gray-300 text-sm">support@agroai.in</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-green-400" />
                <span className="text-gray-300 text-sm">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-green-400" />
                <span className="text-gray-300 text-sm">रांची, झारखंड</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-2 md:mb-0">
              © 2024 AgroAI Jharkhand Edition. All rights reserved.
            </p>
            <div className="flex space-x-4 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;