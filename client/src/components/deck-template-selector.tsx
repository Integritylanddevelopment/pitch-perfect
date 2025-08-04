import { useState } from 'react';
import { cn } from "@/lib/utils";
import { DECK_TEMPLATES } from '@/data/deck-templates';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { DeckTemplate } from '@/types/pitch-deck';

interface DeckTemplateSelectorProps {
  selectedTemplate: string;
  onTemplateSelect: (templateId: string) => void;
  onClose: () => void;
  isOpen: boolean;
}

export function DeckTemplateSelector({ selectedTemplate, onTemplateSelect, onClose, isOpen }: DeckTemplateSelectorProps) {
  const [hoveredTemplate, setHoveredTemplate] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleTemplateSelect = (templateId: string) => {
    onTemplateSelect(templateId);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm z-50 flex items-center justify-center p-4" data-testid="template-selector-overlay">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <div className="p-8 border-b border-gray-200 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white rounded-t-xl relative overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-2">Choose Your Pitch Deck Style</h2>
              <p className="text-blue-100 text-lg">Select the presentation format that best tells your story</p>
            </div>
            <button 
              className="text-white hover:text-blue-200 transition-all duration-200 hover:scale-110 p-2 rounded-full hover:bg-white hover:bg-opacity-20"
              onClick={onClose}
              data-testid="button-close-template-selector"
            >
              <i className="fas fa-times text-2xl"></i>
            </button>
          </div>
          <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-white bg-opacity-10 rounded-full"></div>
          <div className="absolute -top-8 -left-8 w-24 h-24 bg-white bg-opacity-5 rounded-full"></div>
        </div>

        {/* Template Grid */}
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {DECK_TEMPLATES.map((template) => (
              <Card
                key={template.id}
                className={cn(
                  "p-6 cursor-pointer transition-all duration-300 border-2 hover:shadow-2xl relative overflow-hidden group backdrop-blur-md bg-white bg-opacity-95",
                  selectedTemplate === template.id 
                    ? "border-blue-500 bg-blue-50 bg-opacity-95 shadow-lg ring-2 ring-blue-200" 
                    : "border-gray-200 hover:border-blue-300 hover:bg-gray-50 hover:bg-opacity-95",
                  hoveredTemplate === template.id && "transform scale-105 shadow-xl"
                )}
                onClick={() => handleTemplateSelect(template.id)}
                onMouseEnter={() => setHoveredTemplate(template.id)}
                onMouseLeave={() => setHoveredTemplate(null)}
                data-testid={`template-card-${template.id}`}
              >
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-8">
                  <div className={cn(
                    "w-full h-full bg-gradient-to-br",
                    template.color
                  )}></div>
                </div>
                
                {/* Template Header */}
                <div className="relative z-10 flex items-center space-x-4 mb-6">
                  <div className={cn(
                    "w-14 h-14 rounded-xl bg-gradient-to-r flex items-center justify-center text-white text-xl shadow-lg group-hover:scale-110 transition-transform duration-200",
                    template.color
                  )}>
                    <i className={`fas fa-${template.icon}`}></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-1 drop-shadow-sm" data-testid={`template-name-${template.id}`}>
                      {template.name}
                    </h3>
                    <p className="text-sm text-gray-700 leading-relaxed drop-shadow-sm" data-testid={`template-description-${template.id}`}>
                      {template.description}
                    </p>
                  </div>
                </div>

                {/* Template Preview */}
                <div className="relative z-10 space-y-3">
                  <h4 className="text-sm font-semibold text-gray-800 mb-4 flex items-center drop-shadow-sm">
                    <i className="fas fa-list-ol mr-2 text-blue-600"></i>
                    Slide Structure:
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {template.slideStructure.map((slide, index) => (
                      <div 
                        key={index} 
                        className="text-xs bg-white bg-opacity-90 backdrop-blur-sm border border-gray-300 rounded-lg px-3 py-2 text-gray-800 hover:bg-gray-50 hover:bg-opacity-95 transition-all duration-150 shadow-md"
                        data-testid={`slide-preview-${template.id}-${index}`}
                      >
                        <span className="font-semibold text-blue-700">{index + 1}.</span> {slide}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Selection Indicator */}
                {selectedTemplate === template.id && (
                  <div className="relative z-10 mt-6 flex items-center justify-center bg-blue-600 text-white py-2 px-4 rounded-lg">
                    <i className="fas fa-check-circle mr-2 text-lg"></i>
                    <span className="font-semibold">Currently Selected</span>
                  </div>
                )}
                
                {/* Hover Effect */}
                {hoveredTemplate === template.id && selectedTemplate !== template.id && (
                  <div className="relative z-10 mt-6 flex items-center justify-center bg-gray-100 text-gray-700 py-2 px-4 rounded-lg border-2 border-dashed border-blue-300">
                    <i className="fas fa-mouse-pointer mr-2"></i>
                    <span className="font-medium">Click to Select</span>
                  </div>
                )}
              </Card>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="mt-10 flex justify-between items-center">
            <div className="text-sm text-gray-500">
              <i className="fas fa-info-circle mr-2"></i>
              Templates can be changed anytime during your presentation
            </div>
            <div className="flex space-x-4">
              <Button 
                variant="outline" 
                onClick={onClose}
                className="px-6 py-3 text-gray-700 border-gray-300 hover:bg-gray-100 transition-colors duration-200"
                data-testid="button-cancel-template-selection"
              >
                <i className="fas fa-times mr-2"></i>
                Cancel
              </Button>
              <Button 
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
                onClick={onClose}
                data-testid="button-confirm-template-selection"
              >
                <i className="fas fa-check mr-2"></i>
                Start with This Template
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}