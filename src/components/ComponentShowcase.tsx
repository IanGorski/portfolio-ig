"use client";
import Button from '@/components/Button';
import Card from '@/components/Card';
import { useLanguage } from '@/context/LanguageContext';

export default function ComponentShowcase() {
  const { language } = useLanguage();
  
  const title = language === 'es' ? 'Componentes Interactivos' : 'Interactive Components';
  const cardTitle = language === 'es' ? 'Tarjeta con Animaciones' : 'Animated Card';
  const cardText = language === 'es' 
    ? 'Esta tarjeta demuestra transiciones suaves CSS y animaciones con Framer Motion. Pasa el mouse por encima para ver los efectos.'
    : 'This card demonstrates smooth CSS transitions and Framer Motion animations. Hover over it to see the effects.';
  const buttonsTitle = language === 'es' ? 'Botones con Transiciones' : 'Buttons with Transitions';
  
  return (
    <section className="section py-12">
      <h2 className="text-2xl font-bold text-center mb-8 text-gray-900 dark:text-white">
        {title}
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Card showcase */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-zinc-200">
            {cardTitle}
          </h3>
          <Card 
            variant="elevated" 
            hoverable 
            className="h-full min-h-[200px]"
          >
            <div className="flex flex-col justify-between h-full">
              <div>
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mb-4"></div>
                <p className="text-gray-700 dark:text-zinc-300 text-sm leading-relaxed">
                  {cardText}
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-zinc-700">
                <span className="text-xs text-gray-500 dark:text-zinc-400">
                  Card Component
                </span>
              </div>
            </div>
          </Card>
        </div>

        {/* Buttons showcase */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-zinc-200">
            {buttonsTitle}
          </h3>
          <div className="space-y-4">
            <Card variant="outlined" className="p-4">
              <div className="grid grid-cols-2 gap-3">
                <Button variant="primary" size="sm">
                  Primary
                </Button>
                <Button variant="secondary" size="sm">
                  Secondary
                </Button>
                <Button variant="outline" size="sm">
                  Outline
                </Button>
                <Button variant="ghost" size="sm">
                  Ghost
                </Button>
              </div>
            </Card>
            
            <Card variant="glass" className="p-4">
              <Button variant="primary" className="w-full mb-2">
                {language === 'es' ? 'Botón Grande' : 'Large Button'}
              </Button>
              <p className="text-xs text-gray-600 dark:text-zinc-400 text-center">
                {language === 'es' ? 'Con efectos hover y transiciones suaves' : 'With hover effects and smooth transitions'}
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}