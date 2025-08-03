import { useState, useEffect } from 'react';
import { cn } from "@/lib/utils";
import { usePitchDeck } from "@/hooks/use-pitch-deck";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { ROICalculatorInputs } from "@/types/pitch-deck";

export function ROICalculator() {
  const { showCalculator, toggleCalculator, calculateROI, isCalculatingROI, calculations } = usePitchDeck();
  
  const [inputs, setInputs] = useState<ROICalculatorInputs>({
    investmentAmount: 50000,
    successProbability: 70,
    investmentDuration: 3,
    marketScenario: 'moderate',
  });

  const [results, setResults] = useState({
    totalReturn: 0,
    netProfit: 0,
    roiMultiple: 0,
    annualRoi: 0,
    riskLevel: "Moderate",
  });

  // Calculate ROI in real-time
  useEffect(() => {
    const calculateLocalROI = () => {
      const { investmentAmount, successProbability, investmentDuration, marketScenario } = inputs;
      
      // Determine multiplier based on scenario and probability
      let baseMultiplier = 1;
      switch (marketScenario) {
        case "conservative":
          baseMultiplier = successProbability > 60 ? 3 : (successProbability > 40 ? 2.5 : 2);
          break;
        case "moderate":
          baseMultiplier = successProbability > 60 ? 7 : (successProbability > 40 ? 5 : 3);
          break;
        case "aggressive":
          baseMultiplier = successProbability > 60 ? 15 : (successProbability > 40 ? 10 : 5);
          break;
      }
      
      // Apply success probability adjustment
      const adjustedMultiplier = baseMultiplier * (successProbability / 100);
      
      const totalReturn = investmentAmount * adjustedMultiplier;
      const netProfit = totalReturn - investmentAmount;
      const annualRoi = ((Math.pow(adjustedMultiplier, 1/investmentDuration) - 1) * 100);
      
      let riskLevel = "Low";
      if (successProbability < 40) riskLevel = "High";
      else if (successProbability < 70) riskLevel = "Moderate";
      
      setResults({
        totalReturn,
        netProfit,
        roiMultiple: adjustedMultiplier,
        annualRoi,
        riskLevel,
      });
    };

    calculateLocalROI();
  }, [inputs]);

  const handleInputChange = (field: keyof ROICalculatorInputs, value: any) => {
    setInputs(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveCalculation = () => {
    calculateROI(inputs);
  };

  if (!showCalculator) return null;

  return (
    <div className={cn(
      "w-96 bg-white border-l border-gray-200 shadow-xl transition-transform duration-300",
      showCalculator ? "translate-x-0" : "translate-x-full"
    )} data-testid="roi-calculator">
      <div className="h-screen flex flex-col">
        {/* Calculator Header */}
        <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-green-500 to-green-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold">ROI Calculator</h3>
              <p className="text-sm text-green-100">Calculate your investment returns</p>
            </div>
            <button 
              className="text-white hover:text-green-200 transition-colors duration-200"
              onClick={toggleCalculator}
              data-testid="button-close-calculator"
            >
              <i className="fas fa-times text-xl"></i>
            </button>
          </div>
        </div>

        {/* Calculator Inputs */}
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="space-y-6">
            {/* Investment Amount */}
            <div>
              <Label htmlFor="investment-amount" className="block text-sm font-semibold text-gray-800 mb-2">
                Investment Amount
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                <Input
                  id="investment-amount"
                  type="number"
                  placeholder="50000"
                  className="pl-8 text-lg font-medium"
                  value={inputs.investmentAmount}
                  onChange={(e) => handleInputChange('investmentAmount', parseFloat(e.target.value) || 0)}
                  data-testid="input-investment-amount"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">Minimum investment: $25,000</p>
            </div>

            {/* Success Probability */}
            <div>
              <Label className="block text-sm font-semibold text-gray-800 mb-2">
                Success Probability
              </Label>
              <div className="px-3">
                <Slider
                  value={[inputs.successProbability]}
                  onValueChange={(value) => handleInputChange('successProbability', value[0])}
                  max={90}
                  min={10}
                  step={5}
                  className="w-full"
                  data-testid="slider-success-probability"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>10%</span>
                  <span className="font-semibold text-green-500" data-testid="text-success-probability">
                    {inputs.successProbability}%
                  </span>
                  <span>90%</span>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2">Based on your market confidence and risk assessment</p>
            </div>

            {/* Investment Duration */}
            <div>
              <Label htmlFor="investment-duration" className="block text-sm font-semibold text-gray-800 mb-2">
                Investment Duration
              </Label>
              <Select 
                value={inputs.investmentDuration.toString()}
                onValueChange={(value) => handleInputChange('investmentDuration', parseInt(value))}
              >
                <SelectTrigger data-testid="select-investment-duration">
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2">2 years</SelectItem>
                  <SelectItem value="3">3 years</SelectItem>
                  <SelectItem value="5">5 years</SelectItem>
                  <SelectItem value="7">7 years</SelectItem>
                  <SelectItem value="10">10 years</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Market Scenario */}
            <div>
              <Label className="block text-sm font-semibold text-gray-800 mb-2">
                Market Scenario
              </Label>
              <RadioGroup 
                value={inputs.marketScenario}
                onValueChange={(value) => handleInputChange('marketScenario', value as any)}
                className="space-y-2"
              >
                <div className="flex items-center space-x-2 p-3 border border-gray-200 rounded-lg">
                  <RadioGroupItem value="conservative" id="conservative" />
                  <div className="ml-3">
                    <Label htmlFor="conservative" className="font-medium text-sm">Conservative (2-3x)</Label>
                    <div className="text-xs text-gray-500">Steady growth, lower risk</div>
                  </div>
                </div>
                <div className={cn(
                  "flex items-center space-x-2 p-3 border rounded-lg",
                  inputs.marketScenario === 'moderate' 
                    ? "border-green-500 bg-green-50" 
                    : "border-gray-200"
                )}>
                  <RadioGroupItem value="moderate" id="moderate" />
                  <div className="ml-3">
                    <Label htmlFor="moderate" className="font-medium text-sm">Moderate (5-7x)</Label>
                    <div className="text-xs text-gray-500">Balanced growth expectations</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2 p-3 border border-gray-200 rounded-lg">
                  <RadioGroupItem value="aggressive" id="aggressive" />
                  <div className="ml-3">
                    <Label htmlFor="aggressive" className="font-medium text-sm">Aggressive (10-15x)</Label>
                    <div className="text-xs text-gray-500">High growth, higher risk</div>
                  </div>
                </div>
              </RadioGroup>
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="border-t border-gray-200 p-6 bg-gray-50">
          <h4 className="text-lg font-bold text-gray-800 mb-4">Projected Returns</h4>
          
          {/* Key Metrics */}
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Total Return</span>
                <span className="text-xl font-bold text-green-500" data-testid="text-total-return">
                  ${results.totalReturn.toLocaleString()}
                </span>
              </div>
            </div>
            
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Net Profit</span>
                <span className="text-lg font-semibold text-gray-800" data-testid="text-net-profit">
                  ${results.netProfit.toLocaleString()}
                </span>
              </div>
            </div>
            
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">ROI Multiple</span>
                <span className="text-lg font-semibold text-blue-600" data-testid="text-roi-multiple">
                  {results.roiMultiple.toFixed(1)}x
                </span>
              </div>
            </div>
            
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Annual ROI</span>
                <span className="text-lg font-semibold text-green-500" data-testid="text-annual-roi">
                  {results.annualRoi.toFixed(1)}%
                </span>
              </div>
            </div>
          </div>

          {/* Risk Assessment */}
          <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h5 className="text-sm font-semibold text-blue-600 mb-2">Risk Assessment</h5>
            <div className="flex items-center space-x-2">
              <div className="flex-1 bg-blue-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full transition-all duration-300" 
                  style={{ width: `${inputs.successProbability}%` }}
                />
              </div>
              <span className="text-sm font-medium text-blue-600" data-testid="text-risk-level">
                {results.riskLevel}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 space-y-2">
            <Button 
              className="w-full bg-green-500 hover:bg-green-600 text-white"
              onClick={handleSaveCalculation}
              disabled={isCalculatingROI}
              data-testid="button-save-calculation"
            >
              <i className="fas fa-save mr-2"></i>
              {isCalculatingROI ? 'Saving...' : 'Save Calculation'}
            </Button>
            <Button 
              variant="outline" 
              className="w-full border-blue-600 text-blue-600 hover:bg-blue-50"
              data-testid="button-share-calculation"
            >
              <i className="fas fa-share mr-2"></i>Share Results
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
