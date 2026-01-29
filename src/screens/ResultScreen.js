import React from 'react';
import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { analyzeHealthiness } from '../utils/healthAnalyzer';

export default function ResultScreen({ route, navigation }) {
  const { product, imageUri } = route.params;
  const analysis = analyzeHealthiness(product);

  const renderStars = (rating) => {
    let stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Ionicons 
          key={i} 
          name={i <= Math.floor(rating) ? "star" : (i - rating < 1 ? "star-half" : "star-outline")} 
          size={24} 
          color="#FFD700" 
        />
      );
    }
    return stars;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>

        <View style={styles.card}>
          <Image source={{ uri: imageUri }} style={styles.productImage} />
          <View style={styles.cardContent}>
            <Text style={styles.productName}>{product.product_name}</Text>
            
            <View style={styles.statusBadge(analysis.status)}>
              <Text style={styles.statusText}>{analysis.status === 'Healthy' ? '🌿 Healthy' : '⚠️ Unhealthy'}</Text>
            </View>

            <View style={styles.ratingContainer}>
              {renderStars(analysis.rating)}
              <Text style={styles.ratingValue}>{analysis.rating}/5</Text>
            </View>
          </View>
        </View>

        <View style={styles.detailsSection}>
          <Text style={styles.sectionTitle}>Nutrition Analysis</Text>
          <View style={styles.nutritionGrid}>
            <View style={styles.nutritionItem}>
              <Text style={styles.nutLabel}>Fat</Text>
              <Text style={styles.nutValue}>{product.fat}g</Text>
            </View>
            <View style={styles.nutritionItem}>
              <Text style={styles.nutLabel}>Sodium</Text>
              <Text style={styles.nutValue}>{product.sodium}mg</Text>
            </View>
            <View style={styles.nutritionItem}>
              <Text style={styles.nutLabel}>Fiber</Text>
              <Text style={styles.nutValue}>{product.fiber}g</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Key Findings</Text>
          {analysis.reasons.map((reason, index) => (
            <View key={index} style={styles.reasonItem}>
              <Ionicons name="information-circle-outline" size={20} color="#666" />
              <Text style={styles.reasonText}>{reason}</Text>
            </View>
          ))}
          {analysis.reasons.length === 0 && (
            <Text style={styles.reasonText}>Everything looks great! This is a healthy choice.</Text>
          )}

          {product.additives.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Additives Detected</Text>
              <View style={styles.additivesContainer}>
                {product.additives.map((add, index) => (
                  <View key={index} style={styles.additiveTag}>
                    <Text style={styles.additiveText}>{add}</Text>
                  </View>
                ))}
              </View>
            </>
          )}
        </View>

        <TouchableOpacity 
          style={styles.suggestionButton}
          onPress={() => navigation.navigate('Suggestions')}
        >
          <Text style={styles.suggestionButtonText}>Find Healthier Alternatives</Text>
          <Ionicons name="arrow-forward" size={20} color="white" />
        </TouchableOpacity>
      </ScrollView>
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
  },
  content: {
    padding: 20,
    paddingTop: 40,
  },
  backButton: {
    marginBottom: 20,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 25,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    marginBottom: 25,
  },
  productImage: {
    width: '100%',
    height: 250,
  },
  cardContent: {
    padding: 20,
    alignItems: 'center',
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 10,
  },
  statusBadge: (status) => ({
    backgroundColor: status === 'Healthy' ? '#D4F5D4' : '#FFEBEB',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 15,
  }),
  statusText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  ratingValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 10,
  },
  detailsSection: {
    backgroundColor: 'white',
    borderRadius: 25,
    padding: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 15,
    marginBottom: 10,
  },
  nutritionGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  nutritionItem: {
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 10,
    borderRadius: 15,
    flex: 1,
    marginHorizontal: 5,
  },
  nutLabel: {
    fontSize: 12,
    color: '#666',
  },
  nutValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  reasonItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  reasonText: {
    fontSize: 14,
    color: '#555',
  },
  additivesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  additiveTag: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  additiveText: {
    fontSize: 12,
    color: '#666',
  },
  suggestionButton: {
    backgroundColor: '#6C63FF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    borderRadius: 15,
    gap: 10,
    marginBottom: 30,
  },
  suggestionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  }
});
