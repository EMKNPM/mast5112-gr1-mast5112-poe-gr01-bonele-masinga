import React, { useState } from 'react';
import { StyleSheet,Text,View,TextInput,TouchableOpacity,ScrollView,SafeAreaView,FlatList,Alert,Image,Modal, } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RadioButton } from 'react-native-paper';

// Menu Item Interface
interface MenuItem {
  id: string;
  name: string;
  description: string;
  course: string;
  price: string;
}

const Stack = createNativeStackNavigator();

export default function App() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#1E293B' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: 'bold' },
          headerShadowVisible: false,
        }}>
        <Stack.Screen name="Home" options={{ title: "Hat's to eat" }}>
          {(props) => (
            <HomeScreen
              {...props}
              menuItems={menuItems}
              setMenuItems={setMenuItems}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="AddMenu"
          options={{ title: "Chef's Menu Dashboard" }}>
          {(props) => (
            <AddMenuScreen
              {...props}
              menuItems={menuItems}
              setMenuItems={setMenuItems}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="ViewMenu" options={{ title: 'Current Menu Items' }}>
          {(props) => (
            <ViewMenuScreen
              {...props}
              menuItems={menuItems}
              setMenuItems={setMenuItems}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="MenuStats" options={{ title: 'Menu Statistics' }}>
          {(props) => <MenuStatsScreen {...props} menuItems={menuItems} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Helper Input Validation
function isEmpty(value: string) {
  return !value || value.trim().length === 0;
}

// 1st Screen: HomeScreen
function HomeScreen({ navigation, menuItems }: any) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.homeContainer}>
        {/* Hero Card with Local Image */}
        <View style={styles.heroCard}>
          <Image
            source={require('./images/logo.jpg')}
            style={styles.imageSize}
            resizeMode="contain"
          />
          <Text style={styles.heroTitle}>Hats To Eat</Text>
          <Text style={styles.heroSubtitle}>Chef's Digital Menu Manager</Text>
        </View>

        {/* Action Buttons */}
        <TouchableOpacity
          style={styles.primaryButton}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('AddMenu')}>
          <Text style={styles.primaryButtonText}>Add New Dish</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('ViewMenu')}>
          <Text style={styles.secondaryButtonText}>
            View Full Menu ({menuItems.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.statsButton}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('MenuStats')}>
          <Text style={styles.statsButtonText}> View Menu Statistics</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// 2nd Screen: Add Menu Screen
function AddMenuScreen({ navigation, menuItems, setMenuItems }: any) {
  const [dishName, setDishName] = useState('');
  const [description, setDescription] = useState('');
  const [course, setCourse] = useState('Starter');
  const [price, setPrice] = useState('');

  // Status/Feedback States
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Add Dish Handler
  const handleAddDish = () => {
    if (isEmpty(dishName) || isEmpty(description) || isEmpty(price)) {
      setError('Please fill in all input fields.');
      setSuccess('');
      return;
    }

    if (isNaN(Number(price)) || Number(price) <= 0) {
      setError('Please enter a valid price amount.');
      setSuccess('');
      return;
    }

    const newItem: MenuItem = {
      id: Date.now().toString(),
      name: dishName.trim(),
      description: description.trim(),
      course: course,
      price: parseFloat(price).toFixed(2),
    };

    setMenuItems([...menuItems, newItem]);

    // Reset Form
    setDishName('');
    setDescription('');
    setCourse('Starter');
    setPrice('');
    setError('');
    setSuccess(`Successfully added "${newItem.name}" to the menu!`);
  };

  // Remove Dish Handler
  const handleRemoveDish = (idToRemove: string) => {
    const updatedList = menuItems.filter((item: MenuItem) => item.id !== idToRemove);
    setMenuItems(updatedList);
    setSuccess('Menu item removed successfully.');
    setError('');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.sectionHeader}>Add New Menu Item</Text>
        <Text style={styles.sectionSub}>Enter details for the chef's special</Text>

        {/* Alerts */}
        {error !== '' && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}> {error}</Text>
          </View>
        )}

        {success !== '' && (
          <View style={styles.successBox}>
            <Text style={styles.successText}> {success}</Text>
          </View>
        )}

        {/* Form Card */}
        <View style={styles.formCard}>
          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>Dish Name *</Text>
            <TextInput
              style={styles.modernInput}
              placeholder="e.g. Seafood Paella"
              placeholderTextColor="#94A3B8"
              value={dishName}
              onChangeText={(text) => {
                setDishName(text);
                setError('');
              }}
            />
          </View>

          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>Description *</Text>
            <TextInput
              style={[styles.modernInput, styles.multilineInput]}
              placeholder="e.g. Traditional Spanish saffron rice with fresh shellfish"
              placeholderTextColor="#94A3B8"
              multiline
              numberOfLines={3}
              value={description}
              onChangeText={(text) => {
                setDescription(text);
                setError('');
              }}
            />
          </View>

          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>Select Course *</Text>
            <View style={styles.radioGroup}>
              {['Starter', 'Main Course', 'Dessert'].map((item) => (
                <TouchableOpacity
                  key={item}
                  activeOpacity={0.8}
                  style={[
                    styles.courseOption,
                    course === item && styles.selectedCourseOption,
                  ]}
                  onPress={() => setCourse(item)}>
                  <RadioButton.Android
                    value={item}
                    status={course === item ? 'checked' : 'unchecked'}
                    onPress={() => setCourse(item)}
                    color="#2563EB"
                  />
                  <Text style={styles.courseOptionText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>Price (R) *</Text>
            <TextInput
              style={styles.modernInput}
              placeholder="e.g. 145.00"
              placeholderTextColor="#94A3B8"
              keyboardType="numeric"
              value={price}
              onChangeText={(text) => {
                setPrice(text);
                setError('');
              }}
            />
          </View>

          <TouchableOpacity
            style={styles.primaryButton}
            activeOpacity={0.85}
            onPress={handleAddDish}>
            <Text style={styles.primaryButtonText}>Save Dish</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Management Section on Add Screen */}
        {menuItems.length > 0 && (
          <View style={styles.manageSection}>
            <Text style={styles.manageTitle}>Manage Added Items ({menuItems.length})</Text>
            {menuItems.map((item: MenuItem) => (
              <View key={item.id} style={styles.inlineCard}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.inlineDishName}>{item.name}</Text>
                  <Text style={styles.inlineDishCourse}>{item.course} - R{item.price}</Text>
                </View>
                <TouchableOpacity
                  style={styles.removeButton}
                  activeOpacity={0.8}
                  onPress={() => handleRemoveDish(item.id)}>
                  <Text style={styles.removeButtonText}>Remove</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        <TouchableOpacity
          style={styles.secondaryButton}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('ViewMenu')}>
          <Text style={styles.secondaryButtonText}>
            View Menu List ({menuItems.length})
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

// 3rd Screen: View Menu Screen (Featuring Search, Course Filter, Edit, & Delete)
function ViewMenuScreen({ menuItems, setMenuItems }: any) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourseFilter, setSelectedCourseFilter] = useState('All');

  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const [editName, setEditName] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editCourse, setEditCourse] = useState('Starter');
  const [editPrice, setEditPrice] = useState('');
  const [editError, setEditError] = useState('');

  const filteredMenuItems = menuItems.filter((item: MenuItem) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCourse =
      selectedCourseFilter === 'All' || item.course === selectedCourseFilter;
    return matchesSearch && matchesCourse;
  });

  const handleOpenEdit = (item: MenuItem) => {
    setSelectedItem(item);
    setEditName(item.name);
    setEditDescription(item.description);
    setEditCourse(item.course);
    setEditPrice(item.price);
    setEditError('');
    setIsEditModalVisible(true);
  };

  const handleUpdateItem = () => {
    if (isEmpty(editName) || isEmpty(editDescription) || isEmpty(editPrice)) {
      setEditError('All fields must be filled out.');
      return;
    }

    if (isNaN(Number(editPrice)) || Number(editPrice) <= 0) {
      setEditError('Please enter a valid price.');
      return;
    }

    const updatedList = menuItems.map((item: MenuItem) => {
      if (item.id === selectedItem?.id) {
        return {
          ...item,
          name: editName.trim(),
          description: editDescription.trim(),
          course: editCourse,
          price: parseFloat(editPrice).toFixed(2),
        };
      }
      return item;
    });

    setMenuItems(updatedList);
    setIsEditModalVisible(false);
    Alert.alert('Success', 'Menu item updated successfully!');
  };

  const handleRemoveDish = (idToRemove: string, itemName: string) => {
    Alert.alert(
      'Delete Dish',
      `Are you sure you want to remove "${itemName}" from the menu?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            const updatedList = menuItems.filter((item: MenuItem) => item.id !== idToRemove);
            setMenuItems(updatedList);
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.listContainer}>
        <Text style={styles.listHeaderTitle}>
          Menu Management ({filteredMenuItems.length} / {menuItems.length} items shown)
        </Text>

        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search dish by name..."
            placeholderTextColor="#94A3B8"
            value={searchQuery}
            onChangeText={(text) => setSearchQuery(text)}
            autoCapitalize="none"
            clearButtonMode="while-editing"
          />
        </View>

        <View style={styles.filterRow}>
          {['All', 'Starter', 'Main Course', 'Dessert'].map((course) => (
            <TouchableOpacity
              key={course}
              style={[
                styles.filterPill,
                selectedCourseFilter === course && styles.activeFilterPill,
              ]}
              onPress={() => setSelectedCourseFilter(course)}>
              <Text
                style={[
                  styles.filterPillText,
                  selectedCourseFilter === course && styles.activeFilterPillText,
                ]}>
                {course}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {(searchQuery !== '' || selectedCourseFilter !== 'All') && (
          <TouchableOpacity
            style={styles.clearFilterButton}
            onPress={() => {
              setSearchQuery('');
              setSelectedCourseFilter('All');
            }}>
            <Text style={styles.clearFilterButtonText}>Clear Search & Filters</Text>
          </TouchableOpacity>
        )}

        {filteredMenuItems.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>No Matching Menu Items Found</Text>
            <Text style={styles.emptySubtitle}>
              Try adjusting your search query or course filter, or add new items.
            </Text>
          </View>
        ) : (
          <FlatList
            data={filteredMenuItems}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.menuCard}>
                <View style={styles.cardHeader}>
                  <Text style={styles.dishNameText}>{item.name}</Text>
                  <Text style={styles.priceTag}>R{item.price}</Text>
                </View>

                <View style={styles.badgeRow}>
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{item.course}</Text>
                  </View>
                  
                  <View style={styles.actionButtonsRow}>
                    <TouchableOpacity
                      style={styles.editButton}
                      activeOpacity={0.8}
                      onPress={() => handleOpenEdit(item)}>
                      <Text style={styles.editButtonText}>Edit</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.removeButton}
                      activeOpacity={0.8}
                      onPress={() => handleRemoveDish(item.id, item.name)}>
                      <Text style={styles.removeButtonText}>Delete</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <Text style={styles.dishDescription}>{item.description}</Text>
              </View>
            )}
          />
        )}

        {/* Edit Modal */}
        <Modal
          visible={isEditModalVisible}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setIsEditModalVisible(false)}>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.sectionHeader}>Edit Menu Item</Text>
              <Text style={styles.sectionSub}>Update the details below</Text>

              {editError !== '' && (
                <View style={styles.errorBox}>
                  <Text style={styles.errorText}>⚠️ {editError}</Text>
                </View>
              )}

              <ScrollView>
                <View style={styles.inputWrapper}>
                  <Text style={styles.inputLabel}>Dish Name *</Text>
                  <TextInput
                    style={styles.modernInput}
                    value={editName}
                    onChangeText={(text) => {
                      setEditName(text);
                      setEditError('');
                    }}
                  />
                </View>

                <View style={styles.inputWrapper}>
                  <Text style={styles.inputLabel}>Description *</Text>
                  <TextInput
                    style={[styles.modernInput, styles.multilineInput]}
                    multiline
                    numberOfLines={3}
                    value={editDescription}
                    onChangeText={(text) => {
                      setEditDescription(text);
                      setEditError('');
                    }}
                  />
                </View>

                <View style={styles.inputWrapper}>
                  <Text style={styles.inputLabel}>Select Course *</Text>
                  <View style={styles.radioGroup}>
                    {['Starter', 'Main Course', 'Dessert'].map((item) => (
                      <TouchableOpacity
                        key={item}
                        activeOpacity={0.8}
                        style={[
                          styles.courseOption,
                          editCourse === item && styles.selectedCourseOption,
                        ]}
                        onPress={() => setEditCourse(item)}>
                        <RadioButton.Android
                          value={item}
                          status={editCourse === item ? 'checked' : 'unchecked'}
                          onPress={() => setEditCourse(item)}
                          color="#2563EB"
                        />
                        <Text style={styles.courseOptionText}>{item}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                <View style={styles.inputWrapper}>
                  <Text style={styles.inputLabel}>Price (R) *</Text>
                  <TextInput
                    style={styles.modernInput}
                    keyboardType="numeric"
                    value={editPrice}
                    onChangeText={(text) => {
                      setEditPrice(text);
                      setEditError('');
                    }}
                  />
                </View>

                <TouchableOpacity
                  style={styles.primaryButton}
                  activeOpacity={0.85}
                  onPress={handleUpdateItem}>
                  <Text style={styles.primaryButtonText}>Save Changes</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.secondaryButton, { marginTop: 10 }]}
                  activeOpacity={0.85}
                  onPress={() => setIsEditModalVisible(false)}>
                  <Text style={styles.secondaryButtonText}>Cancel</Text>
                </TouchableOpacity>
              </ScrollView>
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

// 4th Screen: Menu Statistics Screen
function MenuStatsScreen({ menuItems }: any) {
  const totalItems = menuItems.length;

  const totalPrice = menuItems.reduce(
    (sum: number, item: MenuItem) => sum + parseFloat(item.price || '0'),
    0
  );
  const averagePrice = totalItems > 0 ? (totalPrice / totalItems).toFixed(2) : '0.00';

  const starterCount = menuItems.filter((i: MenuItem) => i.course === 'Starter').length;
  const mainCount = menuItems.filter((i: MenuItem) => i.course === 'Main Course').length;
  const dessertCount = menuItems.filter((i: MenuItem) => i.course === 'Dessert').length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.sectionHeader}>Chef's Menu Overview</Text>
        <Text style={styles.sectionSub}>Analytical statistics for your culinary offerings</Text>

        <View style={styles.statsCard}>
          <Text style={styles.statsCardLabel}>Total Menu Items</Text>
          <Text style={styles.statsCardValue}>{totalItems}</Text>
        </View>

        <View style={styles.statsCard}>
          <Text style={styles.statsCardLabel}>Average Menu Price</Text>
          <Text style={styles.statsCardValue}>R{averagePrice}</Text>
        </View>

        <Text style={[styles.sectionHeader, { fontSize: 18, marginTop: 10 }]}>
          Course Breakdown
        </Text>
        <Text style={styles.sectionSub}>Item count per course category</Text>

        <View style={styles.breakdownRow}>
          <View style={styles.breakdownCard}>
            <Text style={styles.breakdownTitle}>Starters</Text>
            <Text style={styles.breakdownCount}>{starterCount}</Text>
          </View>

          <View style={styles.breakdownCard}>
            <Text style={styles.breakdownTitle}>Mains</Text>
            <Text style={styles.breakdownCount}>{mainCount}</Text>
          </View>

          <View style={styles.breakdownCard}>
            <Text style={styles.breakdownTitle}>Desserts</Text>
            <Text style={styles.breakdownCount}>{dessertCount}</Text>
          </View>
        </View>

        {totalItems === 0 && (
          <View style={[styles.emptyContainer, { marginTop: 30 }]}>
            <Text style={styles.emptyTitle}>No Statistics Available</Text>
            <Text style={styles.emptySubtitle}>
              Add menu items to populate your culinary statistics dashboard.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// Stylesheet
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  container: {
    padding: 18,
  },
  homeContainer: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  heroCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
  },
  imageSize: {
    width: 250,
    height: 150,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 10,
  },
  heroSubtitle: {
    fontSize: 14,
    color: '#94A3B8',
    marginTop: 4,
  },
  sectionHeader: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
  sectionSub: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 16,
    marginTop: 2,
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  inputWrapper: {
    marginBottom: 14,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 6,
  },
  modernInput: {
    height: 48,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 14,
    fontSize: 15,
    color: '#0F172A',
    backgroundColor: '#F8FAFC',
  },
  multilineInput: {
    height: 75,
    textAlignVertical: 'top',
    paddingTop: 10,
  },
  radioGroup: {
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    padding: 6,
  },
  courseOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  selectedCourseOption: {
    backgroundColor: '#EFF6FF',
  },
  courseOptionText: {
    fontSize: 14,
    color: '#1E293B',
    fontWeight: '600',
    marginLeft: 4,
  },
  primaryButton: {
    backgroundColor: '#2563EB',
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 6,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#2563EB',
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  secondaryButtonText: {
    color: '#2563EB',
    fontSize: 15,
    fontWeight: '700',
  },
  statsButton: {
    backgroundColor: '#0F172A',
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  statsButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  manageSection: {
    marginBottom: 16,
  },
  manageTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 8,
  },
  inlineCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  inlineDishName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  inlineDishCourse: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  searchContainer: {
    marginBottom: 10,
  },
  searchInput: {
    height: 48,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 14,
    fontSize: 15,
    color: '#0F172A',
    backgroundColor: '#FFFFFF',
  },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  filterPill: {
    flex: 1,
    backgroundColor: '#E2E8F0',
    paddingVertical: 8,
    marginHorizontal: 3,
    borderRadius: 8,
    alignItems: 'center',
  },
  activeFilterPill: {
    backgroundColor: '#2563EB',
  },
  filterPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#334155',
  },
  activeFilterPillText: {
    color: '#FFFFFF',
  },
  clearFilterButton: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FCA5A5',
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  clearFilterButtonText: {
    color: '#B91C1C',
    fontWeight: '700',
    fontSize: 13,
  },
  actionButtonsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  editButton: {
    backgroundColor: '#EFF6FF',
    borderColor: '#2563EB',
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  editButtonText: {
    color: '#1D4ED8',
    fontSize: 12,
    fontWeight: '700',
  },
  removeButton: {
    backgroundColor: '#FEE2E2',
    borderColor: '#EF4444',
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  removeButtonText: {
    color: '#991B1B',
    fontSize: 12,
    fontWeight: '700',
  },
  errorBox: {
    backgroundColor: '#FEE2E2',
    borderWidth: 1,
    borderColor: '#F87171',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  errorText: {
    color: '#991B1B',
    fontSize: 13,
    fontWeight: '600',
  },
  successBox: {
    backgroundColor: '#DCFCE7',
    borderWidth: 1,
    borderColor: '#4ADE80',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  successText: {
    color: '#166534',
    fontSize: 13,
    fontWeight: '600',
  },
  listContainer: {
    flex: 1,
    padding: 16,
  },
  listHeaderTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 10,
  },
  menuCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dishNameText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
    flex: 1,
  },
  priceTag: {
    fontSize: 16,
    fontWeight: '800',
    color: '#2563EB',
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 6,
  },
  badge: {
    backgroundColor: '#DBEAFE',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeText: {
    color: '#1E40AF',
    fontSize: 12,
    fontWeight: '700',
  },
  dishDescription: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 2,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 20,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#64748B',
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 6,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '85%',
  },
  statsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
  },
  statsCardLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  statsCardValue: {
    fontSize: 32,
    fontWeight: '800',
    color: '#2563EB',
    marginTop: 6,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  breakdownCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  breakdownTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 4,
  },
  breakdownCount: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
});