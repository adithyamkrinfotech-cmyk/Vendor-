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

const DIETARY_TAGS = [
  'Vegetarian',
  'Vegan',
  'Spicy',
  'Gluten free',
  'Contain Nuts',
];

const INITIAL_ADDON_CATEGORIES = ['Base', 'Big Meal'];

/**
 * Edit Item screen with dietary tags, add-ons, category creation, and image upload.
 */
export default function EditItemScreen({ route, navigation }) {
  const initialItem = route?.params?.item || {};

  const [available, setAvailable] = useState(initialItem.available ?? true);
  const [name, setName] = useState(initialItem.name || 'Garlic Bread');
  const [description, setDescription] = useState(
    'Cheesy Delight in every bite'
  );
  const [category] = useState(initialItem.category || 'Starters');
  const [price, setPrice] = useState('2.8');
  const [calories, setCalories] = useState('90');
  const [selectedTags, setSelectedTags] = useState(['Vegetarian']);

  const [sizeAddOns, setSizeAddOns] = useState([
    { id: 's1', label: 'Regular', price: '₹0', enabled: true },
    { id: 's2', label: 'Medium', price: '₹50', enabled: true },
    { id: 's3', label: 'Large', price: '₹100', enabled: true },
  ]);

  const [dairyAddOns, setDairyAddOns] = useState([
    { id: 'd1', label: 'Regular Milk', price: '₹0', enabled: true },
    { id: 'd2', label: 'Almond', price: '₹50', enabled: true },
    { id: 'd3', label: 'Skimmed', price: '₹55', enabled: true },
  ]);

  const [addonCategories, setAddonCategories] = useState(
    INITIAL_ADDON_CATEGORIES
  );
  const [addonDropdownOpen, setAddonDropdownOpen] = useState(false);
  const [addonCatSearch, setAddonCatSearch] = useState('');
  const [newAddonCategory, setNewAddonCategory] = useState('');
  const [newAddonName, setNewAddonName] = useState('');
  const [newAddonCost, setNewAddonCost] = useState('');

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleAddNewAddon = () => {
    if (!newAddonCategory || !newAddonName.trim() || !newAddonCost.trim()) {
      Alert.alert('Missing Fields', 'Please fill Add On Category, Name, and Cost.');
      return;
    }
    setSizeAddOns((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        label: newAddonName.trim(),
        price: `₹${newAddonCost.trim()}`,
        enabled: true,
      },
    ]);
    setNewAddonName('');
    setNewAddonCost('');
  };

  const handleUpdateItem = () => {
    if (!name.trim() || !price.trim()) {
      Alert.alert('Validation Error', 'Item Name and Price are required.');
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
          <TouchableOpacity
            onPress={() => navigation?.goBack?.()}
            style={styles.backBtn}
          >
            <Text style={styles.backArrow}>{'<'}</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Edit Item</Text>
          <View style={styles.bellPlaceholder} />
        </View>

        <View style={styles.formCard}>
          <View style={styles.switchRow}>
            <Text style={styles.availableLabel}>Available to order</Text>
            <Switch
              value={available}
              onValueChange={setAvailable}
              trackColor={{ false: '#B8B8B8', true: '#1E8449' }}
              thumbColor="#FFFFFF"
            />
          </View>

          <Text style={styles.label}>Item Name</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Item Name"
          />

          <Text style={styles.label}>Description</Text>
          <TextInput
            style={styles.input}
            value={description}
            onChangeText={setDescription}
            placeholder="Description"
          />

          <Text style={styles.label}>Category</Text>
          <View style={styles.selectBox}>
            <Text style={styles.selectText}>{category}</Text>
            <Text style={styles.chevron}>⌄</Text>
          </View>

          <Text style={styles.label}>Price (USD)</Text>
          <View style={styles.inputWithSuffix}>
            <TextInput
              style={styles.suffixInput}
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

          <Text style={styles.sectionHeading}>Add-ons</Text>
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

          <Text style={styles.subHeading}>Dairy (Single Select)</Text>
          <View style={styles.addonsRow}>
            {dairyAddOns.map((addon) => (
              <View key={addon.id} style={styles.addonChip}>
                <View>
                  <Text style={styles.addonName}>{addon.label}</Text>
                  <Text style={styles.addonPrice}>{addon.price}</Text>
                </View>
                <Switch
                  value={addon.enabled}
                  onValueChange={() =>
                    setDairyAddOns((prev) =>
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
              onPress={handleAddNewAddon}
            >
              <Text style={styles.addNewBtnText}>Add New</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.addNewGrid}>
            <View style={styles.addNewCol}>
              <Text style={styles.miniLabel}>Add On Category *</Text>
              <TouchableOpacity
                style={styles.miniInput}
                onPress={() => setAddonDropdownOpen((p) => !p)}
              >
                <Text style={styles.miniInputText} numberOfLines={1}>
                  {newAddonCategory || 'Select Add On Category'}
                </Text>
              </TouchableOpacity>
            </View>
            <View style={styles.addNewCol}>
              <Text style={styles.miniLabel}>Add On Name *</Text>
              <TextInput
                style={styles.miniInput}
                placeholder="Enter Add On Name"
                value={newAddonName}
                onChangeText={setNewAddonName}
              />
            </View>
            <View style={styles.addNewCol}>
              <Text style={styles.miniLabel}>Add On Cost *</Text>
              <TextInput
                style={styles.miniInput}
                placeholder="Enter Add On Cost"
                value={newAddonCost}
                onChangeText={setNewAddonCost}
                keyboardType="numeric"
              />
            </View>
          </View>

          {addonDropdownOpen && (
            <View style={styles.dropdownCard}>
              <TextInput
                style={styles.dropdownSearch}
                placeholder="Search or type new category..."
                value={addonCatSearch}
                onChangeText={setAddonCatSearch}
              />
              {addonCategories
                .filter((c) =>
                  c.toLowerCase().includes(addonCatSearch.toLowerCase())
                )
                .map((c) => (
                  <TouchableOpacity
                    key={c}
                    style={styles.dropdownOption}
                    onPress={() => {
                      setNewAddonCategory(c);
                      setAddonDropdownOpen(false);
                    }}
                  >
                    <Text style={styles.dropdownOptionText}>{c}</Text>
                  </TouchableOpacity>
                ))}
              {addonCatSearch.trim().length > 0 && (
                <TouchableOpacity
                  style={styles.createCatBtn}
                  onPress={() => {
                    const created = addonCatSearch.trim();
                    setAddonCategories((prev) => [...prev, created]);
                    setNewAddonCategory(created);
                    setAddonCatSearch('');
                    setAddonDropdownOpen(false);
                  }}
                >
                  <Text style={styles.createCatText}>
                    + Create category &quot;{addonCatSearch.trim()}&quot;
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          )}

          <View style={styles.uploadBox}>
            <Text style={styles.uploadTitle}>Add food image</Text>
            <Text style={styles.uploadSub}>
              Upload your media here. <Text style={styles.browseText}>Browse</Text>
            </Text>
          </View>

          <TouchableOpacity
            style={styles.updateBtn}
            onPress={handleUpdateItem}
            activeOpacity={0.85}
          >
            <Text style={styles.updateBtnText}>Update Item</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFF5EE' },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 16, paddingTop: 10, paddingBottom: 32 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  backBtn: { width: 32, height: 32, justifyContent: 'center' },
  backArrow: { fontSize: 22, color: '#1A1A1A' },
  title: { flex: 1, fontSize: 20, fontWeight: '700', color: '#1A1A1A' },
  bellPlaceholder: { width: 24 },
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F0E6DF',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  availableLabel: { fontSize: 15, fontWeight: '600', color: '#F45B49' },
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
  selectText: { fontSize: 14, color: '#111111' },
  chevron: { fontSize: 14, color: '#555555' },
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
  sectionHeading: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111111',
    marginTop: 16,
    marginBottom: 8,
  },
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
  dropdownCard: {
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    padding: 8,
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
  },
  dropdownSearch: {
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
    paddingVertical: 6,
    fontSize: 12,
    marginBottom: 4,
  },
  dropdownOption: { paddingVertical: 8, paddingHorizontal: 6 },
  dropdownOptionText: { fontSize: 13, color: '#111111' },
  createCatBtn: { paddingVertical: 8, paddingHorizontal: 6 },
  createCatText: { fontSize: 12.5, color: '#F45B49', fontWeight: '600' },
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
  updateBtn: {
    backgroundColor: '#F45B49',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  updateBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
});
