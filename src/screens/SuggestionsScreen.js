import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, Image, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import suggestionsData from '../data/suggestionsData.json';

import CustomCard from '../components/CustomCard';

export default function SuggestionsScreen({ navigation }) {
  const [filter, setFilter] = useState(null);

  const filteredData = filter 
    ? suggestionsData.filter(item => item.price <= filter)
    : suggestionsData;

  const renderItem = ({ item }) => (
    <CustomCard style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      <View style={styles.badgeContainer}>
        <View style={[styles.sourceBadge, { backgroundColor: item.source === 'Zomato' ? '#E23744' : '#FC8019' }]}>
          <Text style={styles.sourceText}>{item.source}</Text>
        </View>
      </View>
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.itemName}>{item.name}</Text>
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={14} color="white" />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
        </View>
        <Text style={styles.itemPrice}>₹{item.price}</Text>
        <TouchableOpacity style={styles.orderButton}>
          <Text style={styles.orderButtonText}>Order Now</Text>
        </TouchableOpacity>
      </View>
    </CustomCard>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Healthy Suggestions</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.filterContainer}>
          <Text style={styles.filterLabel}>Budget:</Text>
          <TouchableOpacity 
            style={[styles.filterButton, filter === 100 && styles.activeFilter]} 
            onPress={() => setFilter(filter === 100 ? null : 100)}
          >
            <Text style={[styles.filterText, filter === 100 && styles.activeFilterText]}>Under ₹100</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.filterButton, filter === 200 && styles.activeFilter]} 
            onPress={() => setFilter(filter === 200 ? null : 200)}
          >
            <Text style={[styles.filterText, filter === 200 && styles.activeFilterText]}>Under ₹200</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={filteredData}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No items found within this budget. 🥗</Text>
          }
        />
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
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: 'white',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  filterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    gap: 10,
  },
  filterLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  filterButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#DDD',
  },
  activeFilter: {
    backgroundColor: '#6C63FF',
    borderColor: '#6C63FF',
  },
  filterText: {
    fontSize: 14,
    color: '#666',
  },
  activeFilterText: {
    color: 'white',
    fontWeight: '600',
  },
  listContent: {
    padding: 15,
  },
  card: {
    marginBottom: 20,
    overflow: 'hidden',
    padding: 0, // Reset padding from CustomCard for full-width image
  },
  cardImage: {
    width: '100%',
    height: 180,
  },
  badgeContainer: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
  sourceBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  sourceText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  cardContent: {
    padding: 15,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#48BB78',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 5,
    gap: 3,
  },
  ratingText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  itemPrice: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
  },
  orderButton: {
    backgroundColor: '#6C63FF',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  orderButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#999',
  }
});
