# NutriScan 🥗

NutriScan is a cute and modern mobile application built with React Native and Expo that helps users analyze the healthiness of packaged food.

## Features
- 📸 **Detect Food Packet**: Upload an image or use the camera to scan barcodes.
- 🔍 **Barcode Matching**: Matches scanned barcodes with a local food database.
- ⚖️ **Health Analysis**: Rule-based logic to determine if a product is Healthy or Unhealthy.
- ⭐ **Star Rating**: 1-5 star rating based on nutrition values.
- 💡 **Healthy Alternatives**: Suggestions for healthy dishes inspired by Zomato & Swiggy.
- 💰 **Price Filters**: Find healthy food within your budget (₹100/₹200).

## Tech Stack
- React Native
- Expo (Camera, Barcode Scanner, Image Picker)
- React Navigation
- Lucide/Ionicons

## How to Run
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the project:
   ```bash
   npx expo start
   ```
3. Use the Expo Go app on your phone to scan the QR code.

## Logic Rules
- **Fat**: > 20g is considered unhealthy.
- **Sodium**: > 500mg is considered unhealthy.
- **Fiber**: < 3g is considered unhealthy.
- **Additives**: Each additive reduces the overall rating.
