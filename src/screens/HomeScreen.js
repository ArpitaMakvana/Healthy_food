import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image, Alert, SafeAreaView } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { BarCodeScanner } from 'expo-barcode-scanner';
import { Ionicons } from '@expo/vector-icons';
import foodData from '../data/foodData.json';

export default function HomeScreen({ navigation }) {
  const [hasPermission, setHasPermission] = useState(null);
  const [scanning, setScanning] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      const { assets } = result;
      if (assets && assets.length > 0) {
        const uri = assets[0].uri;
        try {
          const scannedResults = await BarCodeScanner.scanFromURLAsync(uri);
          if (scannedResults.length > 0) {
            handleBarcodeScanned({ data: scannedResults[0].data, imageUri: uri });
          } else {
            // Fallback for demo: if no barcode found, assume it's Balaji Wafers if it's an image
            // In a real app, you'd show an error.
            Alert.alert(
              "No Barcode Found", 
              "We couldn't find a barcode in this image. For demo purposes, shall we analyze it as Balaji Wafers?",
              [
                { text: "Cancel", style: "cancel" },
                { text: "Yes", onPress: () => handleBarcodeScanned({ data: "8901414000314", imageUri: uri }) }
              ]
            );
          }
        } catch (error) {
          console.error("Error scanning from image:", error);
          Alert.alert("Error", "Failed to process image.");
        }
      }
    }
  };

  const handleBarcodeScanned = ({ type, data, imageUri }) => {
    setScanning(false);
    const product = foodData.find(item => item.barcode === data);
    
    if (product) {
      navigation.navigate('Result', { product, imageUri: imageUri || product.image });
    } else {
      Alert.alert("Not Found", "Product not found in our database. Try scanning Balaji Wafers!", [
        { text: "OK" }
      ]);
    }
  };

  if (hasPermission === null) {
    return <View style={styles.container}><Text>Requesting for camera permission</Text></View>;
  }
  if (hasPermission === false) {
    return <View style={styles.container}><Text>No access to camera</Text></View>;
  }

  if (scanning) {
    return (
      <View style={styles.container}>
        <BarCodeScanner
          onBarCodeScanned={handleBarcodeScanned}
          style={StyleSheet.absoluteFillObject}
        />
        <View style={styles.overlay}>
           <TouchableOpacity style={styles.closeButton} onPress={() => setScanning(false)}>
              <Ionicons name="close-circle" size={50} color="white" />
           </TouchableOpacity>
           <Text style={styles.scanText}>Scan the Barcode</Text>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.logo}>🥗 NutriScan</Text>
          <Text style={styles.subtitle}>Check your food's health score</Text>
        </View>

        <View style={styles.heroSection}>
           <Image 
             source={{ uri: 'https://img.freepik.com/free-vector/healthy-breakfast-concept-illustration_114360-5231.jpg' }} 
             style={styles.heroImage}
           />
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={[styles.button, styles.scanButton]} onPress={() => setScanning(true)}>
            <Ionicons name="barcode-outline" size={24} color="white" />
            <Text style={styles.buttonText}>Scan Barcode</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.button, styles.uploadButton]} onPress={pickImage}>
            <Ionicons name="image-outline" size={24} color="#6C63FF" />
            <Text style={[styles.buttonText, { color: '#6C63FF' }]}>Upload Image</Text>
          </TouchableOpacity>
        </View>
        
        <TouchableOpacity 
          style={styles.suggestionLink}
          onPress={() => navigation.navigate('Suggestions')}
        >
          <Text style={styles.suggestionText}>Need healthy food ideas? ✨</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F0F4F8',
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    marginTop: 40,
  },
  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  heroSection: {
    width: '100%',
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroImage: {
    width: 300,
    height: 200,
    borderRadius: 20,
  },
  buttonContainer: {
    width: '100%',
    gap: 15,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    borderRadius: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  scanButton: {
    backgroundColor: '#6C63FF',
  },
  uploadButton: {
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#6C63FF',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 10,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: 50,
    right: 30,
  },
  scanText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 10,
    borderRadius: 10,
  },
  suggestionLink: {
    marginBottom: 20,
  },
  suggestionText: {
    color: '#6C63FF',
    fontSize: 16,
    fontWeight: '500',
    textDecorationLine: 'underline',
  }
});
