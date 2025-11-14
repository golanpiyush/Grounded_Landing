'use client';

import { useEffect, useState } from 'react';

export default function Hero() {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const fullPhrase = 'Harm Reduction, Not Shame';

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (currentIndex < fullPhrase.length) {
          setDisplayedText(fullPhrase.substring(0, currentIndex + 1));
          setCurrentIndex(currentIndex + 1);
        } else {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        if (currentIndex > 0) {
          setDisplayedText(fullPhrase.substring(0, currentIndex - 1));
          setCurrentIndex(currentIndex - 1);
        } else {
          setIsDeleting(false);
          setTimeout(() => setCurrentIndex(0), 500);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [currentIndex, isDeleting]);

  return (
    <section className="relative bg-gradient-to-br from-background via-white to-secondary-green/5 py-16 lg:py-24 overflow-hidden">
      {/* Simple gradient background instead of particles */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-green/5 via-transparent to-secondary-green/5 opacity-50" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT CONTENT */}
          <div 
            className={`space-y-8 transition-all duration-800 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
                <span className="text-primary-green">Grounded:</span>{' '}
                <span className="text-secondary-green min-h-[1.2em] inline-block">
                  {displayedText}
                  {displayedText.length > 0 && (
                    <span className="inline-block w-0.5 h-8 bg-secondary-green ml-1 animate-pulse"></span>
                  )}
                </span>
              </h1>
              <p 
                className={`text-xl text-text-secondary leading-relaxed transition-all duration-600 delay-300 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}
              >
                The AI-powered tracker that helps you build a healthier relationship with
                substance use — without judgment.
              </p>
            </div>

            <div 
              className={`space-y-4 transition-all duration-600 delay-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              <p className="text-lg text-text-secondary">
                ✨ <strong>Join early supporters building awareness, not abstinence</strong>
              </p>

              <div className="space-y-3">
                <a
                  href="#pricing"
                  className="inline-flex items-center justify-center px-8 py-4 bg-primary-green text-white font-bold rounded-lg hover:bg-secondary-green transition-all duration-200 text-lg shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
                >
                  JOIN FOUNDING CIRCLE - $129 →
                </a>
                <p className="text-sm text-text-tertiary">
                  ⏰ Limited Founding Memberships Available | Price Increases at Launch
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div 
            className={`relative transition-all duration-800 delay-200 ${
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            <div className="relative rounded-2xl shadow-2xl border-4 border-white bg-white overflow-visible">
              <div className="aspect-[9/16] relative rounded-xl overflow-hidden">
                <img
                  src="/images/dashboard.png"
                  alt="Grounded App Dashboard"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
            </div>

            {/* FLOATING BADGES */}
            <div 
              className={`absolute -top-4 -left-4 bg-accent-orange text-white px-5 py-2 rounded-full text-sm font-bold shadow-xl transition-all duration-500 delay-700 hover:-translate-y-1 ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
              }`}
            >
              🔒 100% Private
            </div>
            <div 
              className={`absolute -bottom-4 -right-4 bg-success-green text-white px-5 py-2 rounded-full text-sm font-bold shadow-xl transition-all duration-500 delay-900 hover:-translate-y-1 ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
              }`}
            >
              🤖 AI Powered
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}