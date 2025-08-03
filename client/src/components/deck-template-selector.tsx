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
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" data-testid="template-selector-overlay">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Choose Your Pitch Deck Style</h2>
              <p className="text-blue-100 mt-1">Select the presentation format that best fits your story</p>
            </div>
            <button 
              className="text-white hover:text-blue-200 transition-colors duration-200"
              onClick={onClose}
              data-testid="button-close-template-selector"
            >
              <i className="fas fa-times text-xl"></i>
            </button>
          </div>
        </div>

        {/* Template Grid */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DECK_TEMPLATES.map((template) => (
              <Card
                key={template.id}
                className={cn(
                  "p-6 cursor-pointer transition-all duration-300 border-2 hover:shadow-lg",
                  selectedTemplate === template.id 
                    ? "border-blue-500 bg-blue-50" 
                    : "border-gray-200 hover:border-gray-300",
                  hoveredTemplate === template.id && "transform scale-105"
                )}
                onClick={() => handleTemplateSelect(template.id)}
                onMouseEnter={() => setHoveredTemplate(template.id)}
                onMouseLeave={() => setHoveredTemplate(null)}
                data-testid={`template-card-${template.id}`}
              >
                {/* Template Header */}
                <div className="flex items-center space-x-4 mb-4">
                  <div className={cn(
                    "w-12 h-12 rounded-lg bg-gradient-to-r flex items-center justify-center text-white text-xl",
                    template.color
                  )}>
                    <i className={`fas fa-${template.icon}`}></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800" data-testid={`template-name-${template.id}`}>
                      {template.name}
                    </h3>
                    <p className="text-sm text-gray-600" data-testid={`template-description-${template.id}`}>
                      {template.description}
                    </p>
                  </div>
                </div>

                {/* Template Preview */}
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Slide Structure:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {template.slideStructure.map((slide, index) => (
                      <div 
                        key={index} 
                        className="text-xs bg-gray-100 rounded px-3 py-2 text-gray-700"
                        data-testid={`slide-preview-${template.id}-${index}`}
                      >
                        {index + 1}. {slide}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Selection Indicator */}
                {selectedTemplate === template.id && (
                  <div className="mt-4 flex items-center text-blue-600">
                    <i className="fas fa-check-circle mr-2"></i>
                    <span className="text-sm font-medium">Currently Selected</span>
                  </div>
                )}
              </Card>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex justify-end space-x-4">
            <Button 
              variant="outline" 
              onClick={onClose}
              data-testid="button-cancel-template-selection"
            >
              Cancel
            </Button>
            <Button 
              className="bg-blue-600 hover:bg-blue-700"
              onClick={onClose}
              data-testid="button-confirm-template-selection"
            >
              Continue with Selected Template
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}