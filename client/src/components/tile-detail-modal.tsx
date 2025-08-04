import { Button } from "@/components/ui/button";

interface TileDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  content: {
    overview: string;
    keyPoints: string[];
    details: string[];
    sources?: string[];
  };
  color?: string;
  icon?: string;
}

export function TileDetailModal({ 
  isOpen, 
  onClose, 
  title, 
  subtitle, 
  content, 
  color = "from-blue-600 to-purple-600",
  icon = "info-circle"
}: TileDetailModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm z-50 flex items-center justify-center p-4" data-testid="tile-detail-modal">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto">
        {/* Header */}
        <div className={`p-6 bg-gradient-to-r ${color} text-white rounded-t-xl relative overflow-hidden`}>
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <i className={`fas fa-${icon} text-xl`}></i>
              </div>
              <div>
                <h2 className="text-2xl font-bold">{title}</h2>
                {subtitle && <p className="text-blue-100 mt-1">{subtitle}</p>}
              </div>
            </div>
            <button 
              className="text-white hover:text-blue-200 transition-all duration-200 hover:scale-110 p-2 rounded-full hover:bg-white hover:bg-opacity-20"
              onClick={onClose}
              data-testid="button-close-detail-modal"
            >
              <i className="fas fa-times text-xl"></i>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Overview */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Overview</h3>
            <p className="text-gray-700 leading-relaxed">{content.overview}</p>
          </div>

          {/* Key Points */}
          {content.keyPoints.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Key Insights</h3>
              <div className="space-y-2">
                {content.keyPoints.map((point, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <i className="fas fa-check text-blue-600 text-xs"></i>
                    </div>
                    <p className="text-gray-700 leading-relaxed">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Detailed Information */}
          {content.details.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Detailed Analysis</h3>
              <div className="space-y-4">
                {content.details.map((detail, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-700 leading-relaxed">{detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Sources */}
          {content.sources && content.sources.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Sources & Research</h3>
              <div className="space-y-2">
                {content.sources.map((source, index) => (
                  <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                    <i className="fas fa-external-link-alt"></i>
                    <span>{source}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 flex justify-end">
          <Button
            onClick={onClose}
            className="bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800"
            data-testid="button-close-detail"
          >
            <i className="fas fa-times mr-2"></i>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}