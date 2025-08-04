import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { usePitchDeck } from "@/hooks/use-pitch-deck";
import { TileDetailModal } from "@/components/tile-detail-modal";
import { getTileDetail } from "@/data/tile-details";

interface IntroductionPageProps {
  onContinue: () => void;
}

export function IntroductionPage({ onContinue }: IntroductionPageProps) {
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [hasReadDisclaimer, setHasReadDisclaimer] = useState(false);
  const [attemptedToContinue, setAttemptedToContinue] = useState(false);
  const [selectedTile, setSelectedTile] = useState<string | null>(null);
  const { createSession } = usePitchDeck();

  useEffect(() => {
    // Create initial session when intro page loads
    createSession();
  }, [createSession]);

  const handleContinue = () => {
    if (!hasReadDisclaimer) {
      setAttemptedToContinue(true);
      return;
    }
    onContinue();
  };

  const handleDisclaimerRead = () => {
    setHasReadDisclaimer(true);
    setShowDisclaimer(false);
    setAttemptedToContinue(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-0 right-0 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-8 py-16">
        {/* Logo/Header Section */}
        <div className="text-center mb-12 max-w-4xl">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 rounded-full flex items-center justify-center shadow-2xl mb-6">
              <i className="fas fa-building text-5xl text-white"></i>
            </div>
            <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 bg-clip-text text-transparent mb-4">
              TechVenture AI
            </h1>
            <p className="text-2xl text-gray-700 font-light">
              Revolutionary AI Automation Solutions
            </p>
          </div>

          <div className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Transforming businesses through intelligent automation and cutting-edge AI technology. 
            Join us in shaping the future of enterprise efficiency.
          </div>
        </div>

        {/* Visual Investment Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 max-w-6xl w-full">
          {/* Market Opportunity */}
          <Card 
            className="p-8 bg-white bg-opacity-90 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-300 group cursor-pointer"
            onClick={() => setSelectedTile('market-size')}
          >
            <div className="text-center">
              <div className="w-16 h-16 mx-auto bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <i className="fas fa-chart-line text-2xl text-white"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Market Size</h3>
              <p className="text-3xl font-bold text-green-600 mb-2">$2.8T</p>
              <p className="text-sm text-gray-600">Global AI automation market by 2030</p>
              <div className="mt-3 text-xs text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <i className="fas fa-click mr-1"></i>Click for detailed analysis
              </div>
            </div>
          </Card>

          {/* Growth Potential */}
          <Card 
            className="p-8 bg-white bg-opacity-90 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-300 group cursor-pointer"
            onClick={() => setSelectedTile('growth-rate')}
          >
            <div className="text-center">
              <div className="w-16 h-16 mx-auto bg-gradient-to-r from-blue-500 to-cyan-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <i className="fas fa-rocket text-2xl text-white"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Growth Rate</h3>
              <p className="text-3xl font-bold text-blue-600 mb-2">150%</p>
              <p className="text-sm text-gray-600">Year-over-year revenue growth</p>
              <div className="mt-3 text-xs text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <i className="fas fa-click mr-1"></i>Click for detailed analysis
              </div>
            </div>
          </Card>

          {/* Investment Return */}
          <Card 
            className="p-8 bg-white bg-opacity-90 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-300 group cursor-pointer"
            onClick={() => setSelectedTile('target-roi')}
          >
            <div className="text-center">
              <div className="w-16 h-16 mx-auto bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <i className="fas fa-coins text-2xl text-white"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Target ROI</h3>
              <p className="text-3xl font-bold text-purple-600 mb-2">10-15x</p>
              <p className="text-sm text-gray-600">Projected return on investment</p>
              <div className="mt-3 text-xs text-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <i className="fas fa-click mr-1"></i>Click for detailed analysis
              </div>
            </div>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Button
            onClick={handleContinue}
            className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 hover:from-blue-700 hover:via-purple-700 hover:to-indigo-800 text-white px-12 py-4 text-xl font-semibold rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105"
            data-testid="button-continue-to-presentation"
          >
            <i className="fas fa-play mr-3"></i>
            View Investment Presentation
          </Button>
          
          {attemptedToContinue && !hasReadDisclaimer && (
            <div className="mt-4 p-4 bg-red-100 border border-red-300 rounded-lg text-red-700">
              <i className="fas fa-exclamation-triangle mr-2"></i>
              You must read the investment disclaimer before continuing.
            </div>
          )}
        </div>

        {/* Disclaimer Button */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <button
            onClick={() => setShowDisclaimer(true)}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              hasReadDisclaimer 
                ? 'bg-green-100 text-green-700 border border-green-300' 
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
            data-testid="button-disclaimer"
          >
            <i className={`fas ${hasReadDisclaimer ? 'fa-check-circle' : 'fa-info-circle'} mr-2`}></i>
            {hasReadDisclaimer ? 'Disclaimer Read' : 'Investment Disclaimer'}
          </button>
        </div>
      </div>

      {/* Disclaimer Modal */}
      {showDisclaimer && (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm z-50 flex items-center justify-center p-4" data-testid="disclaimer-modal">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <div className="p-8 border-b border-gray-200 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-t-xl">
              <h2 className="text-2xl font-bold mb-2">Investment Disclaimer</h2>
              <p className="text-red-100">Important Legal Information</p>
            </div>
            
            <div className="p-8 space-y-6 text-sm text-gray-700 leading-relaxed">
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Risk of Investment Loss</h3>
                <p>All investments are inherently risky and involve the potential for significant loss of capital. Past performance does not guarantee future results. You should carefully consider your investment objectives, level of experience, and risk appetite before making any investment decisions.</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Not a Security Offering</h3>
                <p>This presentation is for informational purposes only and does not constitute an offer to sell or a solicitation of an offer to buy any securities. No securities are being offered or sold through this presentation.</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Forward-Looking Statements</h3>
                <p>This presentation contains forward-looking statements that involve risks and uncertainties. Actual results may differ materially from those projected. These statements are based on current expectations and assumptions that may prove to be incorrect.</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Professional Advice</h3>
                <p>You should consult with qualified legal, tax, and financial advisors before making any investment decisions. This presentation does not constitute professional investment advice tailored to your specific circumstances.</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Regulatory Compliance</h3>
                <p>Any investment opportunities discussed are subject to applicable securities laws and regulations. Investments may only be made by accredited investors in compliance with applicable law.</p>
              </div>
            </div>

            <div className="p-8 border-t border-gray-200 flex justify-end space-x-4">
              <Button
                variant="outline"
                onClick={() => setShowDisclaimer(false)}
                data-testid="button-close-disclaimer"
              >
                Close
              </Button>
              <Button
                onClick={handleDisclaimerRead}
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                data-testid="button-acknowledge-disclaimer"
              >
                <i className="fas fa-check mr-2"></i>
                I Have Read and Understand
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Tile Detail Modal */}
      {selectedTile && (
        <TileDetailModal
          isOpen={!!selectedTile}
          onClose={() => setSelectedTile(null)}
          title={
            selectedTile === 'market-size' ? 'Global AI Market Analysis' :
            selectedTile === 'growth-rate' ? 'Revenue Growth Trajectory' :
            selectedTile === 'target-roi' ? 'Investment Return Projections' : ''
          }
          subtitle={
            selectedTile === 'market-size' ? '$2.8T Market Opportunity by 2030' :
            selectedTile === 'growth-rate' ? '150% Year-over-Year Growth' :
            selectedTile === 'target-roi' ? '10-15x Return Target' : ''
          }
          content={getTileDetail(selectedTile) || { overview: '', keyPoints: [], details: [] }}
          color={
            selectedTile === 'market-size' ? 'from-green-500 to-emerald-600' :
            selectedTile === 'growth-rate' ? 'from-blue-500 to-cyan-600' :
            selectedTile === 'target-roi' ? 'from-purple-500 to-pink-600' : 'from-blue-600 to-purple-600'
          }
          icon={
            selectedTile === 'market-size' ? 'chart-line' :
            selectedTile === 'growth-rate' ? 'rocket' :
            selectedTile === 'target-roi' ? 'coins' : 'info-circle'
          }
        />
      )}

      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes blob {
            0% {
              transform: translate(0px, 0px) scale(1);
            }
            33% {
              transform: translate(30px, -50px) scale(1.1);
            }
            66% {
              transform: translate(-20px, 20px) scale(0.9);
            }
            100% {
              transform: translate(0px, 0px) scale(1);
            }
          }
          .animate-blob {
            animation: blob 7s infinite;
          }
          .animation-delay-2000 {
            animation-delay: 2s;
          }
          .animation-delay-4000 {
            animation-delay: 4s;
          }
        `
      }} />
    </div>
  );
}