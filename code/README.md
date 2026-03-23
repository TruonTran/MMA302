# 📱 React Native Setup Guide (Expo & CLI)

## 🚀 1. Install Expo CLI (Global)

```bash
npm install -g expo-cli
```

---

## 📦 2. Create Project

### 👉 Auto setup

```bash
npx create-expo-app HelloWorld
```

### 👉 Manual setup (blank template)

```bash
npx create-expo-app Hello --template blank
```

---

## ▶️ 3. Run Project

```bash
npx expo start
```

---

## 🧭 4. Install React Navigation

### Core packages

```bash
npm install @react-navigation/native
npm install @react-navigation/native-stack
npm install @react-navigation/drawer
npm install @react-navigation/bottom-tabs
```

### Required dependencies

```bash
npx expo install react-native-screens react-native-safe-area-context react-native-gesture-handler react-native-reanimated react-native-vector-icons react-native-status-bar-height react-native-svg
```

---

## 💾 5. Async Storage

```bash
npm install @react-native-async-storage/async-storage
```

---

## 📊 6. Form Validation & Utilities

```bash
npm install yup
npm install uuid
```

---

## 🔽 7. Picker

```bash
npm install @react-native-picker/picker
npx expo install @react-native-picker/picker
```

---

## 🌐 8. Axios (Optional - easier API calls)

```bash
npm install axios
```

---

## ⚙️ 9. Expo Support Packages

```bash
npx expo install expo-constants
```

---

## ⚠️ Important (for navigation to work properly)

```bash
npx expo install react-native-screens react-native-safe-area-context
npm install @react-navigation/elements
```

---

## 🧠 10. Redux Toolkit

```bash
npm install @reduxjs/toolkit react-redux
```

---

# 📁 Project 1 (Expo Setup)

```bash
npm install -g expo-cli
npx create-expo-app ce180829 --template blank
cd ce180829

npm install @react-navigation/native
npm install @react-navigation/bottom-tabs
npm install @react-navigation/native-stack

npm install react-native-screens react-native-safe-area-context

npm install @react-native-async-storage/async-storage
npm install axios
npm install react-native-dotenv

npm install @react-navigation/elements

npx expo install expo@54

npm install babel-preset-expo
```

---

# 📁 Assignment 2 (React Native CLI)

## 👉 Create project

```bash
npm install -g @react-native-community/cli
npx @react-native-community/cli init TaskManager
```

## 👉 SQLite setup

```bash
npm install react-native-sqlite-storage
npx react-native link react-native-sqlite-storage
```

## 👉 Babel & ESLint

```bash
npm install --save-dev @react-native/babel-preset
npm install --save-dev @react-native/eslint-config
npm install @babel/eslint-parser
```

👉 Create file:

```
.eslintrc.js
```

👉 Reload VS Code:

```
Ctrl + Shift + P → Reload Window
```

---

# 📁 Assignment 2 (Expo version)

```bash
npm install -g expo-cli
npx create-expo-app Hello --template blank

cd TaskManagerExpo

npx expo install expo-sqlite
npx expo install expo@54
```

---
# Thi thử

```bash
npm install @react-navigation/native
npm install @react-navigation/bottom-tabs
npm install @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context
npm install @react-native-async-storage/async-storage
npm install react-native-chart-kit
npm install react-native-svg
npm install @react-navigation/elements

npx expo install react-native-screens
npx expo install @react-native-async-storage/async-storage
```

# 📌 Notes

- Expo dễ dùng hơn → phù hợp beginner
- React Native CLI mạnh hơn → dùng khi cần native module (SQLite, camera nâng cao...)
- Luôn kiểm tra version Expo (`expo@54`) để tránh lỗi
- Nếu navigation lỗi → cài lại dependencies phần **Important**

---

# ✅ Summary

| Công nghệ        | Dùng khi                |
| ---------------- | ----------------------- |
| Expo             | Học + làm nhanh         |
| React Native CLI | Project lớn, cần native |
| AsyncStorage     | Lưu local               |
| SQLite           | Lưu database offline    |
| Axios            | Gọi API                 |
| Redux Toolkit    | Quản lý state           |

---

Nếu anh cần, em có thể:

- Viết luôn **folder structure chuẩn đi thi**
- Hoặc tạo sẵn **template Expense Tracker full CRUD + AsyncStorage + Navigation**

Chỉ cần nói: _"làm template cho t"_ là em build cho anh luôn 😏
