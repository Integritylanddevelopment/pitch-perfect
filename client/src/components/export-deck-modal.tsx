import { useState } from 'react';
import { cn } from "@/lib/utils";
import { usePitchDeck } from "@/hooks/use-pitch-deck";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface ExportDeckModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ExportDeckModal({ isOpen, onClose }: ExportDeckModalProps) {
  const [exportFormat, setExportFormat] = useState<'interactive' | 'static'>('interactive');
  const [isExporting, setIsExporting] = useState(false);
  const { session } = usePitchDeck();

  if (!isOpen) return null;

  const handleExport = async (format: 'interactive' | 'static') => {
    setIsExporting(true);
    
    // Simulate export process
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // In a real implementation, this would:
    // 1. Compile all Q&A responses and context tags
    // 2. Generate a standalone deck with embedded AI responses
    // 3. Create either an interactive version or static PDF
    console.log(`Exporting ${format} deck with all Q&A responses and context tags`);
    
    setIsExporting(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm z-50 flex items-center justify-center p-4" data-testid="export-modal-overlay">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <div className="p-8 border-b border-gray-200 bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 text-white rounded-t-xl relative overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-2">Export Your AI-Enhanced Deck</h2>
              <p className="text-purple-100 text-lg">Create a permanent version with all Q&A insights included</p>
            </div>
            <button 
              className="text-white hover:text-purple-200 transition-all duration-200 hover:scale-110 p-2 rounded-full hover:bg-white hover:bg-opacity-20"
              onClick={onClose}
              data-testid="button-close-export-modal"
            >
              <i className="fas fa-times text-2xl"></i>
            </button>
          </div>
          <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-white bg-opacity-10 rounded-full"></div>
          <div className="absolute -top-8 -left-8 w-24 h-24 bg-white bg-opacity-5 rounded-full"></div>
        </div>

        {/* Export Options */}
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Interactive Export */}
            <Card
              className={cn(
                "p-6 cursor-pointer transition-all duration-300 border-2 hover:shadow-xl relative overflow-hidden group",
                exportFormat === 'interactive' 
                  ? "border-purple-500 bg-purple-50 shadow-lg ring-2 ring-purple-200" 
                  : "border-gray-200 hover:border-purple-300 hover:bg-purple-50"
              )}
              onClick={() => setExportFormat('interactive')}
              data-testid="export-option-interactive"
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="w-full h-full bg-gradient-to-br from-purple-500 to-blue-500"></div>
              </div>
              
              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl flex items-center justify-center text-white text-xl shadow-lg group-hover:scale-110 transition-transform duration-200">
                    <i className="fas fa-magic"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">Interactive AI Deck</h3>
                    <p className="text-sm text-gray-600">Maintains AI Q&A capabilities</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-700">
                    <i className="fas fa-check text-green-500 mr-2"></i>
                    All Q&A responses embedded
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <i className="fas fa-check text-green-500 mr-2"></i>
                    Context tags carry through slides
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <i className="fas fa-check text-green-500 mr-2"></i>
                    Still responds to new questions
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <i className="fas fa-check text-green-500 mr-2"></i>
                    Shareable web link
                  </div>
                </div>

                {exportFormat === 'interactive' && (
                  <div className="mt-6 flex items-center justify-center bg-purple-600 text-white py-2 px-4 rounded-lg">
                    <i className="fas fa-check-circle mr-2 text-lg"></i>
                    <span className="font-semibold">Selected</span>
                  </div>
                )}
              </div>
            </Card>

            {/* Static Export */}
            <Card
              className={cn(
                "p-6 cursor-pointer transition-all duration-300 border-2 hover:shadow-xl relative overflow-hidden group",
                exportFormat === 'static' 
                  ? "border-blue-500 bg-blue-50 shadow-lg ring-2 ring-blue-200" 
                  : "border-gray-200 hover:border-blue-300 hover:bg-blue-50"
              )}
              onClick={() => setExportFormat('static')}
              data-testid="export-option-static"
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="w-full h-full bg-gradient-to-br from-blue-500 to-indigo-500"></div>
              </div>
              
              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white text-xl shadow-lg group-hover:scale-110 transition-transform duration-200">
                    <i className="fas fa-file-pdf"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">Static PDF Deck</h3>
                    <p className="text-sm text-gray-600">Fixed presentation with insights</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-700">
                    <i className="fas fa-check text-green-500 mr-2"></i>
                    All Q&A responses included
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <i className="fas fa-check text-green-500 mr-2"></i>
                    Context-aware content
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <i className="fas fa-check text-green-500 mr-2"></i>
                    Easy to share and print
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <i className="fas fa-check text-green-500 mr-2"></i>
                    Professional PDF format
                  </div>
                </div>

                {exportFormat === 'static' && (
                  <div className="mt-6 flex items-center justify-center bg-blue-600 text-white py-2 px-4 rounded-lg">
                    <i className="fas fa-check-circle mr-2 text-lg"></i>
                    <span className="font-semibold">Selected</span>
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Export Summary */}
          <div className="mt-8 bg-gray-50 rounded-xl p-6">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">
              <i className="fas fa-info-circle mr-2 text-blue-500"></i>
              Your Export Will Include:
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center text-sm text-gray-700">
                  <i className="fas fa-tags mr-2 text-purple-500"></i>
                  <span className="font-medium">3 Context Tags</span> from investor questions
                </div>
                <div className="flex items-center text-sm text-gray-700">
                  <i className="fas fa-comments mr-2 text-blue-500"></i>
                  <span className="font-medium">Q&A Responses</span> for each slide
                </div>
                <div className="flex items-center text-sm text-gray-700">
                  <i className="fas fa-chart-line mr-2 text-green-500"></i>
                  <span className="font-medium">ROI Calculations</span> with your inputs
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center text-sm text-gray-700">
                  <i className="fas fa-palette mr-2 text-orange-500"></i>
                  <span className="font-medium">{session ? 'Custom Template' : 'Problem-Solution Template'}</span>
                </div>
                <div className="flex items-center text-sm text-gray-700">
                  <i className="fas fa-brain mr-2 text-pink-500"></i>
                  <span className="font-medium">AI-Enhanced Content</span> throughout
                </div>
                <div className="flex items-center text-sm text-gray-700">
                  <i className="fas fa-building mr-2 text-indigo-500"></i>
                  <span className="font-medium">Company Branding</span> ready
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-10 flex justify-between items-center">
            <div className="text-sm text-gray-500">
              <i className="fas fa-clock mr-2"></i>
              Export typically takes 30-60 seconds to generate
            </div>
            <div className="flex space-x-4">
              <Button 
                variant="outline" 
                onClick={onClose}
                className="px-6 py-3 text-gray-700 border-gray-300 hover:bg-gray-100 transition-colors duration-200"
                data-testid="button-cancel-export"
                disabled={isExporting}
              >
                <i className="fas fa-times mr-2"></i>
                Cancel
              </Button>
              <Button 
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
                onClick={() => handleExport(exportFormat)}
                data-testid="button-start-export"
                disabled={isExporting}
              >
                {isExporting ? (
                  <>
                    <i className="fas fa-spinner fa-spin mr-2"></i>
                    Generating {exportFormat === 'interactive' ? 'Interactive' : 'PDF'} Deck...
                  </>
                ) : (
                  <>
                    <i className="fas fa-download mr-2"></i>
                    Export {exportFormat === 'interactive' ? 'Interactive' : 'PDF'} Deck
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}