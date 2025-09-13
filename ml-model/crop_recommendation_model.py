"""
Crop Recommendation Model for AgroAI Jharkhand Edition
Mock implementation for crop recommendations
"""

import json
import numpy as np
from typing import Dict, List

class CropRecommendationModel:
    def __init__(self, crops_data_path: str = "../data/jharkhand_crops.json"):
        self.crops_data = self.load_crops_data(crops_data_path)
    
    def load_crops_data(self, path: str) -> Dict:
        try:
            with open(path, 'r', encoding='utf-8') as f:
                return json.load(f)
        except FileNotFoundError:
            return {"crops": []}
    
    def recommend_crops(self, location: Dict, soil_data: Dict, season: str, area_hectares: float) -> List[Dict]:
        recommendations = []
        
        for crop in self.crops_data.get('crops', []):
            if crop.get('season') == season or crop.get('season') == 'Perennial':
                # Calculate basic compatibility
                ph = soil_data.get('ph', 7.0)
                ph_range = crop.get('soil_ph_range', [6.0, 8.0])
                
                if ph_range[0] <= ph <= ph_range[1]:
                    expected_yield = crop.get('yield_per_hectare', {}).get('average', 1000)
                    market_price = crop.get('market_price_range', {}).get('average', 25)
                    cost_per_hectare = crop.get('cost_per_hectare', 30000)
                    
                    total_yield = expected_yield * area_hectares
                    total_revenue = total_yield * market_price
                    total_cost = cost_per_hectare * area_hectares
                    expected_profit = total_revenue - total_cost
                    
                    recommendation = {
                        'crop_id': crop.get('id'),
                        'crop_name': crop.get('name'),
                        'scientific_name': crop.get('scientific_name'),
                        'compatibility_score': 0.8,
                        'expected_yield': expected_yield,
                        'expected_revenue': round(total_revenue, 2),
                        'expected_cost': round(total_cost, 2),
                        'expected_profit': round(expected_profit, 2),
                        'confidence_score': 0.85,
                        'fertilizer_plan': {
                            'npk': crop.get('fertilizer_npk'),
                            'quantity_kg_per_hectare': crop.get('fertilizer_kg_per_hectare'),
                            'total_quantity_kg': crop.get('fertilizer_kg_per_hectare', 100) * area_hectares
                        },
                        'irrigation_schedule': crop.get('irrigation_schedule'),
                        'planting_density': crop.get('planting_density'),
                        'harvest_time': crop.get('harvest_time')
                    }
                    
                    recommendations.append(recommendation)
        
        recommendations.sort(key=lambda x: x['expected_profit'], reverse=True)
        return recommendations[:3]

if __name__ == "__main__":
    model = CropRecommendationModel()
    print("Crop Recommendation Model loaded successfully")