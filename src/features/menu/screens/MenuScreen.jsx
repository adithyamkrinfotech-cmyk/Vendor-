import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  FlatList,
  Switch,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const CATEGORIES = [
  { key: 'All', label: 'All (80)' },
  { key: 'Starters', label: 'Starters (10)' },
  { key: 'Main Course', label: 'Main Course (20)' },
  { key: 'Beverage', label: 'Beverage (10)' },
];

const INITIAL_ITEMS = [
  { id: '1', name: 'Item Name', price: '$00.00', category: 'Starters', available: false },
  { id: '2', name: 'Item Name', price: '$00.00', category: 'Starters', available: true },
  { id: '3', name: 'Item Name', price: '$00.00', category: 'Main Course', available: true },
  { id: '4', name: 'Item Name', price: '$00.00', category: 'Main Course', available: true },
  { id: '5', name: 'Item Name', price: '$00.00', category: 'Beverage', available: true },
  { id: '6', name: 'Item Name', price: '$00.00', category: 'Beverage', available: true },
  { id: '7', name: 'Item Name', price: '$00.00', category: 'Starters', available: true },
];

/**
 * Menu List screen with Existing Menu / Add Items tabs, category filters, and search.
 */
export default function MenuScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('existing');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [items, setItems] = useState(INITIAL_ITEMS);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch = item.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [items, selectedCategory, searchQuery]);

  const toggleAvailability = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, available: !item.available } : item
      )
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Menu</Text>
          <TouchableOpacity
            onPress={() => navigation?.navigate?.('NotificationSettings')}
            activeOpacity={0.7}
            style={styles.bellButton}
          >
            <View style={styles.bellBody} />
            <View style={styles.bellClapper} />
          </TouchableOpacity>
        </View>

        <View style={styles.topTabs}>
          <TouchableOpacity
            style={[
              styles.topTab,
              activeTab === 'existing' && styles.topTabActive,
            ]}
            onPress={() => setActiveTab('existing')}
          >
            <Text
              style={[
                styles.topTabText,
                activeTab === 'existing' && styles.topTabTextActive,
              ]}
            >
              Existing Menu
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.topTab, activeTab === 'add' && styles.topTabActive]}
            onPress={() => {
              setActiveTab('add');
              navigation?.navigate?.('AddItem');
            }}
          >
            <Text
              style={[
                styles.topTabText,
                activeTab === 'add' && styles.topTabTextActive,
              ]}
            >
              Add Items
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.catScroll}
          contentContainerStyle={styles.catContainer}
        >
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.key;
            return (
              <TouchableOpacity
                key={cat.key}
                style={[
                  styles.catPill,
                  isActive ? styles.catPillActive : styles.catPillInactive,
                ]}
                onPress={() => setSelectedCategory(cat.key)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.catText,
                    isActive && styles.catTextActive,
                  ]}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search Item"
            placeholderTextColor="#888888"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <View style={styles.listCard}>
          <FlatList
            data={filteredItems}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
            renderItem={({ item, index }) => {
              const isLast = index === filteredItems.length - 1;
              return (
                <View style={[styles.itemRow, !isLast && styles.rowDivider]}>
                  <View style={styles.iconCircle}>
                    <View style={styles.receiptIcon}>
                      <View style={styles.receiptLine} />
                      <View style={styles.receiptLine} />
                      <View style={[styles.receiptLine, styles.receiptShort]} />
                    </View>
                  </View>

                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemPrice}>{item.price}</Text>

                  <View
                    style={[
                      styles.stockBadge,
                      item.available ? styles.inStockBg : styles.outStockBg,
                    ]}
                  >
                    <Text
                      style={[
                        styles.stockText,
                        item.available
                          ? styles.inStockText
                          : styles.outStockText,
                      ]}
                    >
                      {item.available ? 'In stock' : 'Out of Stock'}
                    </Text>
                  </View>

                  <Switch
                    value={item.available}
                    onValueChange={() => toggleAvailability(item.id)}
                    trackColor={{ false: '#B8B8B8', true: '#1E8449' }}
                    thumbColor="#FFFFFF"
                    style={styles.switchControl}
                  />

                  <TouchableOpacity
                    onPress={() => navigation?.navigate?.('EditItem', { item })}
                    style={styles.editBtn}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.editIcon}>✎</Text>
                  </TouchableOpacity>
                </View>
              );
            }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF5EE',
  },
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  bellButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellBody: {
    width: 16,
    height: 16,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderWidth: 1.8,
    borderColor: '#1A1A1A',
    borderBottomWidth: 2.5,
  },
  bellClapper: {
    width: 5,
    height: 3,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
    backgroundColor: '#1A1A1A',
    marginTop: 1,
  },
  topTabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E5D8CE',
    marginBottom: 14,
  },
  topTab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
  },
  topTabActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#1A1A1A',
  },
  topTabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#777777',
  },
  topTabTextActive: {
    color: '#1A1A1A',
    fontWeight: '600',
  },
  catScroll: {
    flexGrow: 0,
    marginBottom: 12,
  },
  catContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  catPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
  },
  catPillActive: {
    backgroundColor: '#F45B49',
    borderColor: '#F45B49',
  },
  catPillInactive: {
    backgroundColor: 'transparent',
    borderColor: '#E5B8B0',
  },
  catText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  catTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5D8CE',
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 14,
  },
  searchIcon: {
    fontSize: 14,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#111111',
    padding: 0,
  },
  listCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#F0E6DF',
  },
  listContent: {
    paddingBottom: 90,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F2',
  },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#F45B49',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  receiptIcon: {
    width: 14,
    height: 16,
    borderWidth: 1.4,
    borderColor: '#FFFFFF',
    borderRadius: 2,
    padding: 2,
    justifyContent: 'space-between',
  },
  receiptLine: {
    height: 1.4,
    backgroundColor: '#FFFFFF',
  },
  receiptShort: {
    width: '65%',
  },
  itemName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#111111',
  },
  itemPrice: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#111111',
    marginRight: 8,
  },
  stockBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    marginRight: 6,
  },
  inStockBg: {
    backgroundColor: '#D5F5E3',
  },
  outStockBg: {
    backgroundColor: '#FADBD8',
  },
  stockText: {
    fontSize: 10,
    fontWeight: '600',
  },
  inStockText: {
    color: '#1E8449',
  },
  outStockText: {
    color: '#C0392B',
  },
  switchControl: {
    transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }],
    marginRight: 4,
  },
  editBtn: {
    padding: 4,
  },
  editIcon: {
    fontSize: 16,
    color: '#F45B49',
  },
});
