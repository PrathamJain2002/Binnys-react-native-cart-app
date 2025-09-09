# React Native Assignment - Complete Implementation

This project demonstrates all the required features for a comprehensive React Native + Expo assignment.

## 🚀 Features Implemented

### ✅ Optimized Large List
- **5,000 mock items** generated and displayed in FlatList
- **Performance optimizations:**
  - `getItemLayout` for better scrolling performance
  - `windowSize` optimization
  - Infinite scroll with pagination (50 items per page)
  - Memoized components and callbacks
  - `removeClippedSubviews` for memory efficiency

### ✅ Global State Management (Cart System)
- **Zustand** for state management
- **ProductListScreen** with "Add to Cart" functionality
- **CartScreen** showing:
  - Added items with quantity controls
  - Total count and price
  - Remove individual items
  - Clear all functionality

### ✅ Offline Support
- Fetches data from `https://jsonplaceholder.typicode.com/users`
- **AsyncStorage** for caching responses
- **24-hour cache expiry** with fallback to expired cache
- **Offline indicator** when no internet connection
- **Pull-to-refresh** functionality

### ✅ Secure Token Storage
- **Expo SecureStore** for secure token storage
- **Token management** in Settings screen:
  - Set new tokens
  - Generate random tokens
  - Clear stored tokens
  - Display current token status

### ✅ Deep Linking
- **Custom URL scheme:** `myapp://`
- **Deep link examples:**
  - `myapp://user/1` - Opens UserDetailsScreen with userId = 1
  - `myapp://products` - Opens ProductList tab
  - `myapp://cart` - Opens Cart tab
  - `myapp://users` - Opens Users tab
  - `myapp://settings` - Opens Settings tab

### ✅ Code Review Fix
- **Fixed buggy FlatList snippet:**
  ```tsx
  // ❌ Original buggy code:
  <FlatList data={data} renderItem={(item) => <Text>{item.title}</Text>} />
  
  // ✅ Fixed code:
  <FlatList 
    data={data} 
    renderItem={({ item }) => <Text>{item.title}</Text>} 
    keyExtractor={(item) => item.id.toString()}
  />
  ```
- **Issues fixed:**
  - Proper destructuring in `renderItem`
  - Added `keyExtractor` for performance
  - Added TypeScript typing

### ✅ Native Module Concept
- **Device information** using Expo Device API
- **OS version detection** and display
- **Device details** including:
  - Device name, type, brand, model
  - Physical device detection
  - OS version information

## 🛠 Tech Stack

- **React Native** with **Expo**
- **TypeScript** for type safety
- **React Navigation** (Stack + Tabs)
- **Zustand** for state management
- **AsyncStorage** for offline caching
- **Expo SecureStore** for secure storage
- **Expo Linking** for deep linking
- **Expo Device** for device information

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   └── FixedFlatListExample.tsx
├── navigation/          # Navigation configuration
│   └── AppNavigator.tsx
├── screens/            # Screen components
│   ├── ProductListScreen.tsx
│   ├── CartScreen.tsx
│   ├── UsersScreen.tsx
│   ├── UserDetailsScreen.tsx
│   └── SettingsScreen.tsx
├── store/              # State management
│   ├── cartStore.ts
│   └── authStore.ts
├── types/              # TypeScript types
│   └── index.ts
└── utils/              # Utility functions
    ├── dataGenerator.ts
    ├── offlineStorage.ts
    └── deviceInfo.ts
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- Expo CLI
- Expo Go app on your mobile device

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd ReactNativeAssignment
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npx expo start
   ```

4. **Run on device:**
   - Scan the QR code with Expo Go app
   - Or press `i` for iOS simulator
   - Or press `a` for Android emulator

## 📱 App Navigation

### Tab Navigation
- **Products** - Optimized list with 5000 items
- **Cart** - Shopping cart with state management
- **Users** - Offline-capable user list
- **Settings** - Token management and device info

### Deep Links
Test these URLs in your browser or use ADB:
```bash
# Android
adb shell am start -W -a android.intent.action.VIEW -d "myapp://user/1" com.reactnativeassignment.app

# iOS (Simulator)
xcrun simctl openurl booted "myapp://user/1"
```

## 🧪 Testing Features

### 1. Optimized List
- Scroll through 5000 items smoothly
- Notice the infinite loading at the bottom
- Pull to refresh to restart the list

### 2. Cart System
- Add items from the Products tab
- Modify quantities in the Cart tab
- Remove individual items or clear all

### 3. Offline Support
- Load users in the Users tab
- Turn off internet and refresh
- Notice cached data is still available

### 4. Secure Storage
- Go to Settings tab
- Generate and set a token
- Restart the app to see token persistence

### 5. Deep Linking
- Use the deep link URLs above
- Navigate directly to specific screens

## 📊 Performance Features

- **FlatList optimizations** for smooth scrolling
- **Memoized components** to prevent unnecessary re-renders
- **Efficient state management** with Zustand
- **Memory management** with removeClippedSubviews
- **Caching strategy** for offline support

## 🔧 Development Notes

- All components use **functional components** with hooks
- **TypeScript** is used throughout for type safety
- **Clean architecture** with separated concerns
- **Error handling** for network requests
- **Loading states** for better UX

## 📝 Git Commit Suggestions

```bash
# Initial setup
git add .
git commit -m "feat: initial project setup with Expo and TypeScript"

# Core features
git add .
git commit -m "feat: implement optimized FlatList with 5000 items and pagination"

git add .
git commit -m "feat: add Zustand cart state management and cart screen"

git add .
git commit -m "feat: implement offline support with AsyncStorage caching"

git add .
git commit -m "feat: add secure token storage with Expo SecureStore"

git add .
git commit -m "feat: configure deep linking for user details navigation"

git add .
git commit -m "fix: resolve FlatList renderItem destructuring and keyExtractor issues"

git add .
git commit -m "feat: add device information display using native module concepts"

git add .
git commit -m "docs: add comprehensive README with setup and usage instructions"
```

## 🎥 Demo Video Guidance

1. **Start with app overview** - Show all tabs and navigation
2. **Demonstrate optimized list** - Scroll through products, show infinite loading
3. **Show cart functionality** - Add items, modify quantities, remove items
4. **Test offline support** - Load users, turn off internet, show cached data
5. **Demonstrate secure storage** - Set token, restart app, show persistence
6. **Test deep linking** - Use URLs to navigate directly to screens
7. **Show device information** - Display OS version and device details

## 🐛 Troubleshooting

### Common Issues

1. **Metro bundler issues:**
   ```bash
   npx expo start --clear
   ```

2. **Dependency conflicts:**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Deep linking not working:**
   - Ensure app.json has correct scheme
   - Test with ADB or simulator commands

4. **Offline data not loading:**
   - Check internet connection first
   - Clear cache in Users tab and reload

## 📄 License

This project is created for educational purposes as part of a React Native assignment.
