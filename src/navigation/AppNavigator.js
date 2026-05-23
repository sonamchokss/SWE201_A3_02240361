import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import useAuthStore from '../store/useAuthStore';
import { COLORS } from '../utils/constants';

import SignInScreen from '../screens/auth/SignInScreen';
import SignUpScreen from '../screens/auth/SignUpScreen';
import CategoriesScreen from '../screens/categories/CategoriesScreen';
import CreateExpenseScreen from '../screens/expenses/CreateExpenseScreen';
import EditExpenseScreen from '../screens/expenses/EditExpenseScreen';
import ExpenseDetailScreen from '../screens/expenses/ExpenseDetailScreen';
import ExpenseListScreen from '../screens/expenses/ExpenseListScreen';

const Stack = createNativeStackNavigator();
const Tab   = createBottomTabNavigator();

const headerOpts = {
  headerStyle:      { backgroundColor: '#FFFFFF' },
  headerTintColor:  COLORS.text,
  headerTitleStyle: { fontWeight: '700', fontSize: 17, color: COLORS.text },
  headerShadowVisible: false,
};

function ExpensesStack() {
  return (
    <Stack.Navigator screenOptions={headerOpts}>
      <Stack.Screen name="ExpenseList"   component={ExpenseListScreen}
        options={{ headerShown: false }} />
      <Stack.Screen name="ExpenseDetail" component={ExpenseDetailScreen}
        options={{ title: 'Expense Detail' }} />
      <Stack.Screen name="CreateExpense" component={CreateExpenseScreen}
        options={{ title: 'Add Expense' }} />
      <Stack.Screen name="EditExpense"   component={EditExpenseScreen}
        options={{ title: 'Edit Expense' }} />
    </Stack.Navigator>
  );
}

function MainTabs() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown:            false,
        tabBarActiveTintColor:  COLORS.primary,
        tabBarInactiveTintColor:'#C4B5FD',
        tabBarHideOnKeyboard:   true,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth:  0,
          elevation:       20,
          shadowColor:     '#7C3AED',
          shadowOffset:    { width: 0, height: -4 },
          shadowOpacity:   0.08,
          shadowRadius:    12,
          paddingBottom:   Math.max(insets.bottom, 8),
          paddingTop:      8,
          height:          60 + insets.bottom,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '700' },
        tabBarIcon: ({ focused, color, size }) => {
          if (route.name === 'Expenses')
            return <Ionicons name={focused ? 'home' : 'home-outline'} size={size} color={color} />;
          if (route.name === 'Categories')
            return <Ionicons name={focused ? 'grid' : 'grid-outline'} size={size} color={color} />;
        },
      })}>
      <Tab.Screen name="Expenses"   component={ExpensesStack} options={{ tabBarLabel: 'Home' }} />
      <Tab.Screen name="Categories" component={CategoriesScreen}
        options={{
          headerShown:      true,
          title:            'Categories',
          headerStyle:      { backgroundColor: '#FFFFFF' },
          headerTintColor:  COLORS.text,
          headerTitleStyle: { fontWeight: '700', color: COLORS.text },
          headerShadowVisible: false,
          tabBarLabel: 'Categories',
        }} />
    </Tab.Navigator>
  );
}

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SignIn" component={SignInScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  return isAuthenticated ? <MainTabs /> : <AuthStack />;
}
