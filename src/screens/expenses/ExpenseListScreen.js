import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput, TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import EmptyState from '../../components/EmptyState';
import ErrorMessage from '../../components/ErrorMessage';
import ExpenseCard from '../../components/ExpenseCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import useFetchExpenses from '../../hooks/useFetchExpenses';
import useAuthStore from '../../store/useAuthStore';
import useExpenseStore from '../../store/useExpenseStore';
import { COLORS } from '../../utils/constants';
import { formatCurrency } from '../../utils/formatters';

const ExpenseListScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const {
    categories, isLoading, error,
    selectedFilter, setSelectedFilter,
    searchQuery,    setSearchQuery,
    getFilteredExpenses, getTotalAmount,
  } = useExpenseStore();

  const user    = useAuthStore((s) => s.user);
  const signOut = useAuthStore((s) => s.signOut);
  const { fetchData, refresh, isRefreshing } = useFetchExpenses();
  const filtered = getFilteredExpenses();
  const chipFilters = [
    { id: 'all', label: 'All', color: COLORS.primary },
    ...categories.map((c) => ({ id: c.id, label: c.name, color: c.color })),
  ];

  const renderChip = (id, label, color) => {
    const active = selectedFilter === id;
    return (
      <TouchableOpacity key={id}
        style={[styles.chip, active && { backgroundColor: color || COLORS.primary,
          borderColor: 'transparent' }]}
        onPress={() => setSelectedFilter(id)}>
        <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
      </TouchableOpacity>
    );
  };

  if (isLoading && !isRefreshing) {
    return <LoadingSpinner fullScreen message="Fetching your expenses…" />;
  }

  return (
    <SafeAreaView style={styles.root} edges={['top']}>

      {/* ── Gradient hero card ── */}
      <LinearGradient
        colors={[COLORS.gradientStart, COLORS.gradientEnd]}
        start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
        style={styles.heroCard}>

        {/* Top row */}
        <View style={styles.heroTop}>
          <View>
            <Text style={styles.greeting}>Hello, {user?.name?.split(' ')[0] || 'there'} 👋</Text>
            <Text style={styles.heroTitle}>My Expenses</Text>
          </View>
          <TouchableOpacity style={styles.signOutCircle} onPress={signOut}>
            <Ionicons name="log-out-outline" size={18} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Balance */}
        <Text style={styles.balanceLabel}>Total Balance</Text>
        <Text style={styles.balanceAmount}>{formatCurrency(getTotalAmount())}</Text>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <View style={styles.statIconWrap}>
              <Ionicons name="arrow-down-outline" size={14} color={COLORS.income} />
            </View>
            <View>
              <Text style={styles.statLabel}>Transactions</Text>
              <Text style={styles.statValue}>{filtered.length} records</Text>
            </View>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <View style={[styles.statIconWrap, { backgroundColor: 'rgba(239,68,68,0.2)' }]}>
              <Ionicons name="arrow-up-outline" size={14} color={COLORS.expense} />
            </View>
            <View>
              <Text style={styles.statLabel}>Expenses</Text>
              <Text style={[styles.statValue, { color: '#FFB3B3' }]}>
                {formatCurrency(getTotalAmount())}
              </Text>
            </View>
          </View>
        </View>
      </LinearGradient>

      {/* ── Search ── */}
      <View style={styles.searchWrap}>
        <Ionicons name="search-outline" size={17} color={COLORS.textMuted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search transactions…"
          placeholderTextColor="#C4B5FD"
          value={searchQuery}
          onChangeText={setSearchQuery}
          clearButtonMode="while-editing"
        />
      </View>

      {/* ── Filter chips ── */}
      <FlatList
        horizontal
        data={chipFilters}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => renderChip(item.id, item.label, item.color)}
        showsHorizontalScrollIndicator={false}
        style={styles.chipRow}
        contentContainerStyle={styles.chipContent}
      />

      {/* ── Section header ── */}
      <View style={styles.sectionRow}>
        <Text style={styles.sectionTitle}>Transactions</Text>
        <Text style={styles.sectionCount}>{filtered.length} total</Text>
      </View>

      {error ? <ErrorMessage message={error} onRetry={fetchData} /> : null}

      {/* ── List ── */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ExpenseCard expense={item}
            onPress={() => navigation.navigate('ExpenseDetail', { expense: item })} />
        )}
        contentContainerStyle={
          filtered.length === 0
            ? [styles.emptyContainer, { paddingBottom: 12 + insets.bottom }]
            : { paddingBottom: 8 + insets.bottom }
        }
        ListEmptyComponent={
          !isLoading && !error ? (
            <EmptyState
              iconName="receipt-outline"
              title="No transactions yet"
              message="Tap the + button to add your first expense."
              actionLabel="Add Expense"
              onAction={() => navigation.navigate('CreateExpense')}
            />
          ) : null
        }
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={refresh}
            colors={[COLORS.primary]} tintColor={COLORS.primary} />
        }
        showsVerticalScrollIndicator={false}
      />

      {/* ── FAB ── */}
      <TouchableOpacity hitSlop={{ top: 6, left: 6, right: 6, bottom: 6 }}
        style={[styles.fab, { bottom: 12 + insets.bottom }]}
        onPress={() => navigation.navigate('CreateExpense')}>
        <LinearGradient colors={[COLORS.gradientStart, COLORS.gradientEnd]}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
          style={styles.fabGradient}>
          <Ionicons name="add" size={28} color="#fff" />
        </LinearGradient>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root:           { flex: 1, backgroundColor: COLORS.background },
  // Hero
  heroCard:       { marginHorizontal: 20, marginTop: 12, borderRadius: 24,
    padding: 22, marginBottom: 6 },
  heroTop:        { flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'flex-start', marginBottom: 16 },
  greeting:       { fontSize: 13, color: 'rgba(255,255,255,0.8)', fontWeight: '500' },
  heroTitle:      { fontSize: 20, fontWeight: '800', color: '#fff', marginTop: 2 },
  signOutCircle:  { width: 38, height: 38, borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center', alignItems: 'center' },
  balanceLabel:   { fontSize: 12, color: 'rgba(255,255,255,0.7)',
    fontWeight: '600', letterSpacing: 0.5, textTransform: 'uppercase' },
  balanceAmount:  { fontSize: 38, fontWeight: '800', color: '#fff',
    marginTop: 4, marginBottom: 20, letterSpacing: 0.5 },
  statsRow:       { flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16, padding: 14, gap: 12 },
  statItem:       { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  statIconWrap:   { width: 32, height: 32, borderRadius: 10,
    backgroundColor: 'rgba(34,197,94,0.2)',
    justifyContent: 'center', alignItems: 'center' },
  statDivider:    { width: 1, backgroundColor: 'rgba(255,255,255,0.2)' },
  statLabel:      { fontSize: 11, color: 'rgba(255,255,255,0.7)', fontWeight: '500' },
  statValue:      { fontSize: 13, color: '#fff', fontWeight: '700', marginTop: 1 },
  // Search
  searchWrap:     { flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', marginHorizontal: 20, marginTop: 14,
    marginBottom: 0,
    borderRadius: 14, paddingHorizontal: 14, gap: 8,
    borderWidth: 1.5, borderColor: COLORS.border,
    shadowColor: '#7C3AED', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
  searchInput:    { flex: 1, paddingVertical: 12, fontSize: 14,
    color: COLORS.text, fontWeight: '500' },
  // Filter chips
  chipRow:        { marginTop: 8, marginBottom: 0, maxHeight: 36,
    flexGrow: 0, zIndex: 10, overflow: 'visible' },
  chipContent:    { paddingHorizontal: 20, paddingVertical: 0, gap: 8,
    flexDirection: 'row', flexWrap: 'nowrap', alignItems: 'center' },
  chip:           { paddingHorizontal: 16, paddingVertical: 0, borderRadius: 20,
    borderWidth: 1.5, borderColor: COLORS.border, backgroundColor: '#fff',
    height: 36, justifyContent: 'center', alignItems: 'center', flexShrink: 0 },
  chipText:       { fontSize: 12, fontWeight: '700', color: COLORS.text,
    textAlign: 'center', includeFontPadding: false, lineHeight: 14 },
  chipTextActive: { color: '#fff' },
  // Section
  sectionRow:     { flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginHorizontal: 20, marginTop: 8, marginBottom: 6 },
  sectionTitle:   { fontSize: 16, fontWeight: '800', color: COLORS.text },
  sectionCount:   { fontSize: 12, color: COLORS.textMuted, fontWeight: '600' },
  emptyContainer: { flex: 1, minHeight: 300 },
  // FAB
  fab:            { position: 'absolute', right: 20, bottom: 24,
    width: 58, height: 58, borderRadius: 29,
    shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4, shadowRadius: 12, elevation: 10 },
  fabGradient:    { width: 58, height: 58, borderRadius: 29,
    justifyContent: 'center', alignItems: 'center' },
});

export default ExpenseListScreen;
