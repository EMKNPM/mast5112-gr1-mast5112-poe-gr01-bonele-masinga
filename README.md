# MAST_APP
# User Experience
The application is very easy to use.
The navigation is clearly labeled and convenient to use.
The application does display error and success notifications.
Yes, the application validates user input.
The application maintains visual consistency

# Reference List
Debnath, P., 2023. How to Create Search Filter in React Native | Search in FlatList. Available from: https://www.youtube.com/watch?v=Q4S9M9rJAxk [Accessed 18 November 2026].

Grimm, S., 2023. Build your own React Native Book Tracker (Barcode Scanner, Google APIs, Firebase, Expo). Available from: https://www.youtube.com/watch?v=RdJhqaOIWn0 [Accessed 18 November 2026].

Grimm, S., 2024. The Best React Native Menus with Zeego. Available from: https://www.youtube.com/watch?v=U7rzrV4_p14 [Accessed 18 November 2026].

Grimm, S., 2025. React Native Drawer Navigation with Expo Router. Available from: https://www.youtube.com/watch?v=65xmaJNpZVY [Accessed 18 November 2026].

PedroTech, 2026. React Native Full Course 2026 | Build a Mobile App Using Expo. Available from: https://www.youtube.com/watch?v=CfJs1JB9kjQ [Accessed 18 November 2026].

# YouTube Link
https://youtu.be/khUrQUmbZKg

# Changelog
All notable enhancements, features, and UX updates made to the React Native application are documented in this changelog.

[1.4.0] - 2026-11 (Part 5: User Experience & Polish)
User Experience & Architecture Refinements
Modular Code Structure: Extracted repetitive UI elements and forms into clean, reusable components (FormInput, CourseSelector) to streamline codebase maintenance.

Centralized Validation Engine: Created a unified validateDish utility function to handle robust form validation across both creation and editing flows.

Interactive Feedback & Touch Responsiveness: Configured precise activeOpacity states and visual cues across all touchable buttons and action elements.

Cohesive Design System: Unified typography hierarchy, spacing, and styling tokens around a polished Slate/Blue culinary palette (#1E293B, #2563EB, #F8FAFC).

Enhanced Visual Feedback: Polished error warning boxes and success confirmation banners to provide clear, immediate communication to the chef.

[1.3.0] - 2026-11 (Part 3 & POE Adjustments: Statistics & Home Optimization)
Features Added
Menu Statistics Dashboard (MenuStatsScreen):

Added a dedicated statistics view displaying the total number of captured menu items.

Computed and displayed the average price across all dishes, formatted to two decimal places (R0.00).

Added precise course category breakdown counts (Starters, Mains, Desserts).

Home Screen Optimization:

Removed the total menu items counter card from the home dashboard per updated design requirements while retaining quick access to the analytics screen via a dedicated "View Menu Statistics" button.

[1.2.0] - 2026-11 (Part 2: Search, Course Filtering & Management)
 Features Added
Real-Time Dish Search: Integrated a search input bar on the menu list screen, allowing the chef to filter items dynamically by name.

Course Category Filtering: Added interactive course filter pills (All, Starter, Main Course, Dessert) to isolate dishes instantly.

Reset Filters Utility: Implemented a dedicated "Clear Search & Filters" button to restore the full menu view instantly.

[1.1.0] - 2026-11 (Part 1: Edit, Update, & Delete Functionality)
Features Added
Edit & Update Workflow: Added an Edit button to each menu item card, triggering a slide-up modal pre-populated with existing item details for quick modification.

Instant State Reflection: Ensured all updates, edits, and deletions reflect immediately across the application state via shared React Hooks.

Deletion Safeguards: Integrated a native confirmation prompt (Alert.alert) when removing dishes to prevent accidental data loss.

[1.0.0] - 2026-11 (Initial Foundation & Base Setup)
 Core Features
Stack Navigation: Set up React Navigation (NativeStackNavigator) linking the Home screen, Add Menu screen, and View Menu screen.

Data Capture: Form handling for capturing dish names, descriptions, course types (using RadioButton.Android), and prices.

Hero Branding: Integrated local brand assets (logo.jpg) into a custom hero header card on the home screen.

# Chef's Digital Menu Manager ("Hats To Eat")

"Hats To Eat" is a modern, responsive React Native mobile application built for chefs and culinary managers to seamlessly capture, manage, search, filter, and analyze restaurant menus on the go.

---

## Features & Functionality

* **Dish Management (Add, Edit, Delete):**
  * Add new culinary items specifying name, description, course category (*Starter*, *Main Course*, *Dessert*), and price (R).
  * Edit and update existing menu items in real time via an intuitive slide-up modal interface.
  * Remove or delete dishes with confirmation prompts to prevent accidental deletions.
* **Search & Course Filtering:**
  * Real-time search bar to quickly find dishes by their name.
  * Course category filter pills to isolate items by Starters, Mains, or Desserts.
  * Dedicated "Clear Search & Filters" trigger to reset views instantly.
* **Menu Statistics Dashboard:**
  * Dedicated analytics screen displaying the total number of menu items.
  * Computes and displays the average menu price formatted in Rands (R).
  * Breakdown counts of items available within each course category.
* **Exceptional User Experience (UX):**
  * Clean, cohesive professional design system utilizing a Slate and Blue culinary color palette (`#1E293B`, `#2563EB`, `#F8FAFC`).
  * Robust input validation with meaningful error warnings and success feedback banners.
  * Optimized navigation via React Navigation stack headers.

---

## Tech Stack

* **Framework:** React Native / Expo
* **Navigation:** React Navigation (`@react-navigation/native`, `@react-navigation/native-stack`)
* **UI Components:** React Native Paper (`RadioButton.Android`)
* **Language:** TypeScript / JavaScript
* **Navigation:** React Navigation (`@react-navigation/native`, `@react-navigation/native-stack`)
* **UI Components:** React Native Paper (`RadioButton.Android`)
* **Language:** TypeScript / JavaScript
