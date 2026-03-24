import { StatusBar } from 'expo-status-bar';
import './global.css';
import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GluestackUIProvider } from '@gluestack-ui/themed';
import { config as defaultConfig } from '@gluestack-ui/config';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './src/lib/query-client';
import { useAuth } from './src/stores/auth';
import { useThemeStore } from './src/stores/theme';
import { buildThemeConfig, getAccentHex } from './src/theme/gluestack';
import HomeScreen from './src/screens/Home';
import FormScreen from './src/screens/Form';
import ApiScreen from './src/screens/Api';
import SettingsScreen from './src/screens/Settings';
import LoginScreen from './src/screens/Login';
import { Home, Pencil, Settings, Cloud } from 'lucide-react-native';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function Tabs() {
  const { accent } = useThemeStore();
  const accentColor = getAccentHex(accent);
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: accentColor || '#3B82F6',
        tabBarIcon: ({ color }) => {
          switch (route.name) {
            case 'Home':
              return <Home size={24} color={color as string} />;
            case 'Form':
              return <Pencil size={24} color={color as string} />;
            case 'Api':
              return <Cloud size={24} color={color as string} />;
            case 'Settings':
              return <Settings size={24} color={color as string} />;
            default:
              return null;
          }
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Form" component={FormScreen} />
      <Tab.Screen name="Api" component={ApiScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  const { isAuthenticated } = useAuth();
  const { mode, accent, radiusMode } = useThemeStore();
  const config = buildThemeConfig(accent, radiusMode) || defaultConfig;

  return (
    <QueryClientProvider client={queryClient}>
      <GluestackUIProvider config={config} colorMode={mode}>
        <NavigationContainer theme={mode === 'dark' ? DarkTheme : DefaultTheme}>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            {isAuthenticated ? (
              <Stack.Screen name="AppTabs" component={Tabs} />
            ) : (
              <Stack.Screen name="Auth" component={LoginScreen} />
            )}
          </Stack.Navigator>
        </NavigationContainer>
        <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
      </GluestackUIProvider>
    </QueryClientProvider>
  );
}
