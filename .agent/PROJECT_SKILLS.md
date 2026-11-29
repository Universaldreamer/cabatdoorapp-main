# 🎯 Antigravity Skills — CabDoor Project

This file documents the specialized capabilities and technical workflows implemented during the CabDoor modernization.

## 1. Advanced SEO & Schema Engineering
- **GEO Schema Integration**: Automated injection of `GeoCoordinates` for cities and organizations.
- **AEO (Answer Engine Optimization)**: Structured `FAQPage` and `QAPage` data to maximize visibility in AI search and snippets.
- **Multi-Schema Injection**: Support for concurrent `Organization`, `Service`, `LocalBusiness`, and `Breadcrumb` schemas on a single page.

## 2. Persistent State Management
- **Zustand + Persistence**: Implementation of a decentralized state store that survives authentication redirects and page reloads.
- **Hydration Safety**: Patterns for ensuring SSR-compatible client-side state hydration.

## 3. UI/UX Transformation
- **Uber-Style Components**: Creation of high-impact search inputs with visual connectors.
- **Premium Aesthetics**: Implementation of glassmorphism, dynamic animations (Framer Motion), and professional color tokens.
- **Loading UX**: Standardized use of `EnhancedLoadingSkeleton` across the booking flow.

## 4. Standardized Utilities
- **Centralized Date Handling**: Standardized 24-hour date-time formatting via `booking-date.ts`.
- **API Wrapper**: Robust error handling and credential management in `lib/api.ts`.
- **SEO Factory**: Dynamic metadata and structured data generation for route-based routing.

---
*Created: 2026-04-20 · Project: CabDoor*
