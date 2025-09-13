#!/usr/bin/env python3
"""
AgroAI Model Training Script
This script trains both crop recommendation and disease detection models.
"""

import os
import sys
import argparse
from datetime import datetime

# Add current directory to path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from crop_recommendation_model import CropRecommendationModel
from disease_detection_model import DiseaseDetectionModel

def train_crop_model():
    """Train crop recommendation model"""
    print("🌱 Training Crop Recommendation Model")
    print("-" * 40)
    
    model = CropRecommendationModel()
    
    # Generate synthetic data
    print("📊 Generating synthetic training data...")
    df = model.generate_synthetic_data(n_samples=10000)
    print(f"Generated {len(df)} samples")
    
    # Prepare data
    print("🔧 Preparing data...")
    X, y = model.prepare_data(df)
    
    # Train model
    print("🤖 Training Random Forest model...")
    X_scaled, y = model.train_model(X, y, model_type='random_forest')
    
    # Evaluate model
    print("📈 Evaluating model...")
    accuracy, cv_scores = model.evaluate_model(X, y)
    
    # Save model
    print("💾 Saving model...")
    model.save_model()
    
    print("✅ Crop recommendation model training completed!")
    return model

def train_disease_model():
    """Train disease detection model"""
    print("\n🌿 Training Disease Detection Model")
    print("-" * 40)
    
    model = DiseaseDetectionModel()
    
    # Generate synthetic data
    print("📊 Generating synthetic training data...")
    model.generate_synthetic_images(num_images_per_class=500)
    
    # Prepare data
    print("🔧 Preparing data...")
    train_generator, val_generator = model.prepare_data('data/synthetic_images')
    
    # Train model
    print("🤖 Training MobileNet model...")
    history = model.train_model(train_generator, val_generator, epochs=20, model_type='mobilenet')
    
    # Evaluate model
    print("📈 Evaluating model...")
    accuracy = model.evaluate_model(val_generator)
    
    # Save model
    print("💾 Saving model...")
    model.save_model()
    
    print("✅ Disease detection model training completed!")
    return model

def test_models():
    """Test both trained models"""
    print("\n🧪 Testing Trained Models")
    print("-" * 40)
    
    # Test crop recommendation model
    print("Testing crop recommendation model...")
    crop_model = CropRecommendationModel()
    crop_model.load_model()
    
    test_soil = {
        'ph': 6.5,
        'nitrogen': 120,
        'phosphorus': 60,
        'potassium': 80,
        'moisture': 65,
        'temperature': 28,
        'rainfall': 800,
        'organic_matter': 2.5
    }
    
    crop_predictions = crop_model.predict_crop(test_soil)
    print("Top 3 crop recommendations:")
    for i, pred in enumerate(crop_predictions, 1):
        print(f"  {i}. {pred['crop']} (Confidence: {pred['confidence']:.4f})")
    
    # Test disease detection model
    print("\nTesting disease detection model...")
    disease_model = DiseaseDetectionModel()
    disease_model.load_model()
    
    # Create a test image
    test_img = disease_model._generate_base_leaf_image()
    test_img = disease_model._apply_disease_pattern(test_img, 'Leaf Blight')
    
    # Save test image
    import cv2
    test_img_path = 'test_leaf.jpg'
    cv2.imwrite(test_img_path, test_img)
    
    # Predict disease
    disease_prediction = disease_model.predict_disease(test_img_path)
    print(f"Disease prediction: {disease_prediction['disease']} (Confidence: {disease_prediction['confidence']:.4f})")
    
    # Clean up test image
    os.remove(test_img_path)
    
    print("✅ Model testing completed!")

def main():
    """Main function"""
    parser = argparse.ArgumentParser(description='Train AgroAI ML models')
    parser.add_argument('--crop', action='store_true', help='Train crop recommendation model')
    parser.add_argument('--disease', action='store_true', help='Train disease detection model')
    parser.add_argument('--all', action='store_true', help='Train all models')
    parser.add_argument('--test', action='store_true', help='Test trained models')
    
    args = parser.parse_args()
    
    print("🚀 AgroAI Model Training Pipeline")
    print("=" * 50)
    print(f"Started at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    
    # Create models directory
    os.makedirs('models', exist_ok=True)
    
    try:
        if args.all or args.crop:
            train_crop_model()
        
        if args.all or args.disease:
            train_disease_model()
        
        if args.test:
            test_models()
        
        if not any([args.crop, args.disease, args.all, args.test]):
            print("No training option specified. Use --help for available options.")
            print("Example: python train_models.py --all")
    
    except Exception as e:
        print(f"❌ Error during training: {str(e)}")
        sys.exit(1)
    
    print(f"\n🎉 Training pipeline completed at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")

if __name__ == "__main__":
    main()
