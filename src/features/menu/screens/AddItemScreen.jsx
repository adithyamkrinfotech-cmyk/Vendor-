import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Switch,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BulkUploadScreen from './BulkUploadScreen';
import AddCategoryModal from '../modals/AddCategoryModal';

const INITIAL_CATEGORIES = ['Starters', 'Soups', 'Salads', 'Side Dishes'];
const DIETARY_TAGS = [
  'Vegetarian',
  'Vegan',
  'Spicy',
  'Gluten free',
  'Contain Nuts',
];

/**
 * Add Items screen under Menu with Bulk Upload, searchable Category dropdown,
 * Dietary tags, Add-ons, and Add Item validation.
 */
export default function AddItemScreen({ navigation }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [catDropdownOpen, setCatDropdownOpen] = useState(false);
  const [catSearch, setCatSearch] = useState('');
  const [price, setPrice] = useState('');
  const [calories, setCalories] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);

  const [bulkModalVisible, setBulkModalVisible] = useState(false);
  const [addCatModalVisible, setAddCatModalVisible] = useState(false);
  const [addonCategories, setAddonCategories] = useState(['Size', 'Dairy']);
  const [newAddonCategory, setNewAddonCategory] = useState('');
  const [newAddonName, setNewAddonName] = useState('');
  const [newAddonCost, setNewAddonCost] = useState('');

  const [sizeAddOns, setSizeAddOns] = useState([
    { id: 's1', label: 'Regular', price: '₹0', enabled: true },
    { id: 's2', label: 'Medium', price: '₹50', enabled: true },
    { id: 's3', label: 'Large', price: '₹100', enabled: true },
  ]);

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleAddItem = () => {
    if (!name.trim() || !selectedCategory || !price.trim()) {
      Alert.alert(
        'Validation Error',
        'Item Name, Category, and Price are required.'
      );
      return;
    }
    navigation?.goBack?.();
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Menu</Text>
        </View>

        <View style={styles.topTabs}>
          <TouchableOpacity
            style={styles.topTab}
            onPress={() => navigation?.goBack?.()}
          >
            <Text style={styles.topTabText}>Existing Menu</Text>
          </TouchableOpacity>
          <View style={[styles.topTab, styles.topTabActive]}>
            <Text style={[styles.topTabText, styles.topTabTextActive]}>
              Add Items
            </Text>
          </View>
        </View>

        <View style={styles.formCard}>
          <TouchableOpacity
            style={styles.bulkBtn}
            onPress={() => setBulkModalVisible(true)}
            activeOpacity={0.8}
          >
            <Text style={styles.bulkBtnText}>Bulk Upload Menu Items</Text>
          </TouchableOpacity>

          <Text style={styles.orText}>Or</Text>

          <Text style={styles.sectionTitle}>Add Single Item</Text>

          <Text style={styles.label}>Item Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Item Name"
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.label}>Description</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Item Description"
            value={description}
            onChangeText={setDescription}
          />

          <Text style={styles.label}>Category</Text>
          <TouchableOpacity
            style={styles.selectBox}
            onPress={() => setCatDropdownOpen((p) => !p)}
          >
            <Text style={styles.selectText}>
              {selectedCategory || 'Select Item Category'}
            </Text>
            <Text style={styles.chevron}>⌄</Text>
          </TouchableOpacity>

          {catDropdownOpen && (
            <View style={styles.dropdownCard}>
              <TextInput
                style={styles.dropdownSearch}
                placeholder="Search category..."
                value={catSearch}
                onChangeText={setCatSearch}
              />
              {categories
                .filter((c) =>
                  c.toLowerCase().includes(catSearch.toLowerCase())
                )
                .map((c) => (
                  <TouchableOpacity
                    key={c}
                    style={[
                      styles.dropdownOption,
                      selectedCategory === c && styles.dropdownOptionActive,
                    ]}
                    onPress={() => {
                      setSelectedCategory(c);
                      setCatDropdownOpen(false);
                    }}
                  >
                    <Text style={styles.dropdownOptionText}>{c}</Text>
                  </TouchableOpacity>
                ))}
              {catSearch.trim().length > 0 &&
                !categories.some(
                  (c) => c.toLowerCase() === catSearch.trim().toLowerCase()
                ) && (
                  <TouchableOpacity
                    style={styles.createCatBtn}
                    onPress={() => {
                      const created = catSearch.trim();
                      setCategories((prev) => [...prev, created]);
                      setSelectedCategory(created);
                      setCatSearch('');
                      setCatDropdownOpen(false);
                    }}
                  >
                    <Text style={styles.createCatText}>
                      + Create new category &quot;{catSearch.trim()}&quot;
                    </Text>
                  </TouchableOpacity>
                )}
            </View>
          )}

          <Text style={styles.label}>Price (USD)</Text>
          <View style={styles.inputWithSuffix}>
            <TextInput
              style={styles.suffixInput}
              placeholder="Enter Price"
              value={price}
              onChangeText={setPrice}
              keyboardType="decimal-pad"
            />
            <Text style={styles.suffix}>$</Text>
          </View>

          <Text style={styles.label}>Calories (Cal)</Text>
          <View style={styles.inputWithSuffix}>
            <TextInput
              style={styles.suffixInput}
              placeholder="Enter Calories"
              value={calories}
              onChangeText={setCalories}
              keyboardType="numeric"
            />
            <Text style={styles.suffix}>Kcal</Text>
          </View>

          <Text style={styles.label}>Dietary &amp; Allergen tags</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tagsRow}
          >
            {DIETARY_TAGS.map((tag) => {
              const isSelected = selectedTags.includes(tag);
              return (
                <TouchableOpacity
                  key={tag}
                  style={[
                    styles.tagPill,
                    isSelected ? styles.tagSelected : styles.tagUnselected,
                  ]}
                  onPress={() => toggleTag(tag)}
                >
                  <Text
                    style={[
                      styles.tagText,
                      isSelected && styles.tagTextSelected,
                    ]}
                  >
                    {tag}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <Text style={styles.sectionTitle}>Add-ons</Text>
          <Text style={styles.subHeading}>Size (Single Select)</Text>
          <View style={styles.addonsRow}>
            {sizeAddOns.map((addon) => (
              <View key={addon.id} style={styles.addonChip}>
                <View>
                  <Text style={styles.addonName}>{addon.label}</Text>
                  <Text style={styles.addonPrice}>{addon.price}</Text>
                </View>
                <Switch
                  value={addon.enabled}
                  onValueChange={() =>
                    setSizeAddOns((prev) =>
                      prev.map((a) =>
                        a.id === addon.id ? { ...a, enabled: !a.enabled } : a
                      )
                    )
                  }
                  trackColor={{ false: '#CCC', true: '#F45B49' }}
                  thumbColor="#FFFFFF"
                  style={styles.miniSwitch}
                />
              </View>
            ))}
          </View>

          <View style={styles.addNewHeader}>
            <Text style={styles.subHeading}>Add New Add On</Text>
            <TouchableOpacity
              style={styles.addNewBtn}
              onPress={() => setAddCatModalVisible(true)}
            >
              <Text style={styles.addNewBtnText}>Add New</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.addNewGrid}>
            <View style={styles.addNewCol}>
              <Text style={styles.miniLabel}>Add On Category *</Text>
              <TouchableOpacity
                style={styles.miniInput}
                onPress={() =>
                  setNewAddonCategory(addonCategories[0] || 'Size')
                }
              >
                <Text style={styles.miniInputText} numberOfLines={1}>
                  {newAddonCategory || 'Select'}
                </Text>
              </TouchableOpacity>
            </View>
            <View style={styles.addNewCol}>
              <Text style={styles.miniLabel}>Add On Name *</Text>
              <TextInput
                style={styles.miniInput}
                value={newAddonName}
                onChangeText={setNewAddonName}
              />
            </View>
            <View style={styles.addNewCol}>
              <Text style={styles.miniLabel}>Add On Cost *</Text>
              <TextInput
                style={styles.miniInput}
                value={newAddonCost}
                onChangeText={setNewAddonCost}
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.uploadBox}>
            <Text style={styles.uploadTitle}>Add food image</Text>
            <Text style={styles.uploadSub}>
              Upload your media here. <Text style={styles.browseText}>Browse</Text>
            </Text>
          </View>

          <TouchableOpacity
            style={styles.addItemBtn}
            onPress={handleAddItem}
            activeOpacity={0.85}
          >
            <Text style={styles.addItemBtnText}>Add Item</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <BulkUploadScreen
        visible={bulkModalVisible}
        onClose={() => setBulkModalVisible(false)}
      />

      <AddCategoryModal
        visible={addCatModalVisible}
        onClose={() => setAddCatModalVisible(false)}
        onAddCategory={(cat) => {
          setAddonCategories((prev) => [...prev, cat.name]);
          setNewAddonCategory(cat.name);
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFF5EE' },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 18, paddingTop: 12, paddingBottom: 32 },
  header: { marginBottom: 14 },
  title: { fontSize: 22, fontWeight: '700', color: '#1A1A1A' },
  topTabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E5D8CE',
    marginBottom: 14,
  },
  topTab: { flex: 1, paddingVertical: 10, alignItems: 'center' },
  topTabActive: { borderBottomWidth: 2, borderBottomColor: '#1A1A1A' },
  topTabText: { fontSize: 14, fontWeight: '500', color: '#777777' },
  topTabTextActive: { color: '#1A1A1A', fontWeight: '600' },
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F0E6DF',
  },
  bulkBtn: {
    borderWidth: 1,
    borderColor: '#D4D4D4',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  bulkBtnText: { fontSize: 14, fontWeight: '600', color: '#1A1A1A' },
  orText: {
    textAlign: 'center',
    fontSize: 12,
    color: '#888888',
    marginVertical: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 6,
  },
  label: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#111111',
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#111111',
  },
  selectBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  selectText: { fontSize: 14, color: '#555555' },
  chevron: { fontSize: 14, color: '#555555' },
  dropdownCard: {
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    padding: 8,
    marginTop: 6,
    backgroundColor: '#FFFFFF',
  },
  dropdownSearch: {
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
    paddingVertical: 6,
    fontSize: 13,
    marginBottom: 4,
  },
  dropdownOption: { paddingVertical: 8, paddingHorizontal: 8, borderRadius: 6 },
  dropdownOptionActive: { backgroundColor: '#FADBD8' },
  dropdownOptionText: { fontSize: 13.5, color: '#111111' },
  createCatBtn: { paddingVertical: 8, paddingHorizontal: 8 },
  createCatText: { fontSize: 13, color: '#F45B49', fontWeight: '600' },
  inputWithSuffix: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  suffixInput: { flex: 1, paddingVertical: 10, fontSize: 14, color: '#111111' },
  suffix: { fontSize: 13, color: '#666666' },
  tagsRow: { flexDirection: 'row', gap: 8, paddingVertical: 4 },
  tagPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
  },
  tagSelected: { backgroundColor: '#F45B49', borderColor: '#F45B49' },
  tagUnselected: { backgroundColor: '#FFFFFF', borderColor: '#E5B8B0' },
  tagText: { fontSize: 12.5, color: '#111111' },
  tagTextSelected: { color: '#FFFFFF', fontWeight: '600' },
  subHeading: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
  },
  addonsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  addonChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F8F8',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    gap: 6,
  },
  addonName: { fontSize: 11.5, fontWeight: '600', color: '#111111' },
  addonPrice: { fontSize: 10.5, color: '#666666' },
  miniSwitch: { transform: [{ scaleX: 0.7 }, { scaleY: 0.7 }] },
  addNewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 8,
  },
  addNewBtn: {
    backgroundColor: '#F45B49',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 6,
  },
  addNewBtnText: { color: '#FFFFFF', fontSize: 11.5, fontWeight: '600' },
  addNewGrid: { flexDirection: 'row', gap: 6, marginBottom: 12 },
  addNewCol: { flex: 1 },
  miniLabel: { fontSize: 10, color: '#333333', marginBottom: 4 },
  miniInput: {
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 7,
    fontSize: 11,
  },
  miniInputText: { fontSize: 11, color: '#666666' },
  uploadBox: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#E5B8B0',
    borderRadius: 10,
    backgroundColor: '#FFF9F6',
    paddingVertical: 22,
    alignItems: 'center',
    marginBottom: 16,
  },
  uploadTitle: { fontSize: 13.5, fontWeight: '600', color: '#333333' },
  uploadSub: { fontSize: 12, color: '#666666', marginTop: 4 },
  browseText: { fontWeight: '700', color: '#111111' },
  addItemBtn: {
    backgroundColor: '#F45B49',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  addItemBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
});
