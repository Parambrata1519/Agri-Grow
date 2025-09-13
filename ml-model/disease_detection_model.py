"""
Disease Detection Model for AgroAI Jharkhand Edition
Mock implementation for plant disease detection
"""

import json
import random
from typing import Dict, List

class DiseaseDetectionModel:
    def __init__(self):
        self.diseases_database = {
            'ragi': [
                {'name': 'Blast', 'severity': 'High', 'confidence': 0.85, 'remedy': 'Apply fungicide'},
                {'name': 'Leaf Spot', 'severity': 'Medium', 'confidence': 0.72, 'remedy': 'Remove affected leaves'},
                {'name': 'Root Rot', 'severity': 'High', 'confidence': 0.78, 'remedy': 'Improve drainage'}
            ],
            'maize': [
                {'name': 'Downy Mildew', 'severity': 'High', 'confidence': 0.88, 'remedy': 'Apply fungicide'},
                {'name': 'Leaf Blight', 'severity': 'Medium', 'confidence': 0.75, 'remedy': 'Remove affected leaves'},
                {'name': 'Rust', 'severity': 'Low', 'confidence': 0.65, 'remedy': 'Apply sulfur'}
            ],
            'arhar': [
                {'name': 'Wilt', 'severity': 'High', 'confidence': 0.82, 'remedy': 'Remove affected plants'},
                {'name': 'Sterility Mosaic', 'severity': 'Medium', 'confidence': 0.70, 'remedy': 'Use resistant varieties'}
            ],
            'litchi': [
                {'name': 'Anthracnose', 'severity': 'High', 'confidence': 0.90, 'remedy': 'Apply copper fungicide'},
                {'name': 'Powdery Mildew', 'severity': 'Medium', 'confidence': 0.68, 'remedy': 'Apply sulfur'}
            ]
        }
    
    def detect_disease(self, image_data: str, crop_name: str) -> Dict:
        """
        Detect disease from image and crop name
        
        Args:
            image_data: Base64 encoded image or image path
            crop_name: Name of the crop
        
        Returns:
            Dictionary with disease detection results
        """
        # Normalize crop name
        crop_name_lower = crop_name.lower()
        
        # Find matching crop
        crop_key = None
        for key in self.diseases_database.keys():
            if key in crop_name_lower or crop_name_lower in key:
                crop_key = key
                break
        
        if not crop_key:
            return {
                'disease_found': False,
                'message': 'Crop not recognized. Please check the crop name.',
                'suggested_crops': list(self.diseases_database.keys())
            }
        
        # Get possible diseases for this crop
        possible_diseases = self.diseases_database[crop_key]
        
        # Simulate disease detection (in real implementation, this would use CNN)
        if random.random() < 0.7:  # 70% chance of detecting a disease
            detected_disease = random.choice(possible_diseases)
            
            return {
                'disease_found': True,
                'crop': crop_name,
                'disease': detected_disease,
                'detected_at': '2025-09-13T10:00:00Z',
                'treatment_plan': [
                    'Remove affected plant parts',
                    'Apply recommended fungicide',
                    'Improve air circulation',
                    'Monitor for 2 weeks'
                ],
                'prevention_tips': [
                    'Use disease-free seeds',
                    'Practice crop rotation',
                    'Maintain proper spacing',
                    'Avoid overhead watering'
                ],
                'confidence': detected_disease['confidence'],
                'severity': detected_disease['severity']
            }
        else:
            return {
                'disease_found': False,
                'crop': crop_name,
                'message': 'No disease detected. Plant appears healthy.',
                'health_score': 0.85,
                'recommendations': [
                    'Continue current care practices',
                    'Monitor for any changes',
                    'Maintain proper nutrition',
                    'Ensure good drainage'
                ]
            }
    
    def get_disease_info(self, disease_name: str) -> Dict:
        """Get detailed information about a specific disease"""
        for crop_diseases in self.diseases_database.values():
            for disease in crop_diseases:
                if disease['name'].lower() == disease_name.lower():
                    return {
                        'name': disease['name'],
                        'severity': disease['severity'],
                        'description': f"Common disease affecting crops with {disease['severity'].lower()} severity",
                        'symptoms': [
                            'Yellowing of leaves',
                            'Spots on plant parts',
                            'Stunted growth',
                            'Wilting'
                        ],
                        'treatment': disease['remedy'],
                        'prevention': [
                            'Use resistant varieties',
                            'Practice crop rotation',
                            'Maintain field hygiene',
                            'Apply preventive fungicides'
                        ]
                    }
        
        return {'error': 'Disease not found in database'}

def main():
    """Test the disease detection model"""
    model = DiseaseDetectionModel()
    
    # Test disease detection
    result = model.detect_disease("mock_image_data", "ragi")
    print("Disease Detection Result:")
    print(json.dumps(result, indent=2))
    
    # Test disease info
    info = model.get_disease_info("Blast")
    print("\nDisease Information:")
    print(json.dumps(info, indent=2))

if __name__ == "__main__":
    main()