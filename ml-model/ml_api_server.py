"""
ML API Server for AgroAI Jharkhand Edition
Provides crop recommendation and disease detection APIs
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import os
import sys

# Add parent directory to path to import models
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from crop_recommendation_model import CropRecommendationModel
from disease_detection_model import DiseaseDetectionModel

app = Flask(__name__)
CORS(app)

# Initialize models
crop_model = CropRecommendationModel()
disease_model = DiseaseDetectionModel()

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'OK',
        'service': 'AgroAI ML API Server',
        'version': '1.0.0',
        'models_loaded': True
    })

@app.route('/recommend', methods=['POST'])
def recommend_crops():
    """Crop recommendation endpoint"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        required_fields = ['location', 'soil', 'season', 'area_ha']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'Missing required field: {field}'}), 400
        
        location = data['location']
        soil = data['soil']
        season = data['season']
        area_ha = data['area_ha']
        
        recommendations = crop_model.recommend_crops(
            location=location,
            soil_data=soil,
            season=season,
            area_hectares=area_ha
        )
        
        return jsonify({
            'success': True,
            'recommendations': recommendations,
            'total': len(recommendations)
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/detect-disease', methods=['POST'])
def detect_disease():
    """Disease detection endpoint"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        required_fields = ['image', 'crop_name']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'Missing required field: {field}'}), 400
        
        image_data = data['image']
        crop_name = data['crop_name']
        
        result = disease_model.detect_disease(image_data, crop_name)
        
        return jsonify({
            'success': True,
            'result': result
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/disease-info/<disease_name>', methods=['GET'])
def get_disease_info(disease_name):
    """Get disease information endpoint"""
    try:
        info = disease_model.get_disease_info(disease_name)
        
        if 'error' in info:
            return jsonify({
                'success': False,
                'error': info['error']
            }), 404
        
        return jsonify({
            'success': True,
            'disease_info': info
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/crops', methods=['GET'])
def get_available_crops():
    """Get list of available crops for disease detection"""
    try:
        crops = list(disease_model.diseases_database.keys())
        
        return jsonify({
            'success': True,
            'crops': crops,
            'total': len(crops)
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

if __name__ == '__main__':
    print("Starting AgroAI ML API Server...")
    print("Available endpoints:")
    print("  GET  /health - Health check")
    print("  POST /recommend - Crop recommendations")
    print("  POST /detect-disease - Disease detection")
    print("  GET  /disease-info/<name> - Disease information")
    print("  GET  /crops - Available crops")
    
    app.run(host='0.0.0.0', port=8001, debug=True)
