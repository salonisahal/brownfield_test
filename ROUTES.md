# IPA lock Cert — Screens & Navigation

## How to run
cd /home/hewlett/projects/frontendX_backend_merged/frontend_runs/run_28e4f8cb_20260714_084329/project
npm install && npx expo start
# Press 'a' for Android, 'i' for iOS simulator, 'w' for web,
# or scan the QR code with the Expo Go app on a physical iOS/Android device.

## Screens
| Screen | File | Description |
|--------|------|-------------|
| Home | src/screens/HomeScreen.tsx | Premium SaaS hero, collaboration cards, and CTA. |
| Features | src/screens/FeaturesScreen.tsx | Feature cards for analytics, community, and automation. |
| Pricing | src/screens/PricingScreen.tsx | Pricing plans with selectable cards and CTA. |
| Testimonials | src/screens/TestimonialsScreen.tsx | Swipeable testimonials with pagination. |
| Resources | src/screens/ResourcesScreen.tsx | Resource library with selectable cards. |
| Company | src/screens/CompanyScreen.tsx | Company values and trust messaging. |
| Contact | src/screens/ContactScreen.tsx | Contact form with validation and success state. |
| Login | src/screens/LoginScreen.tsx | Authentication form with reset and Google sign-in. |
| NotFound | src/screens/NotFoundScreen.tsx | Fallback screen for unknown routes. |

## Navigation map
- Home -> Pricing (tap "Get Started Free")
- Drawer menu -> Features, Pricing, Testimonials, Resources, Company, Contact, Login (select drawer item)
- Contact -> Contact (tap Submit updates success state)
- Contact -> Contact (tap Reset clears fields)
- Login -> Login (tap Login validates and shows message)
- Login -> Login (tap Forgot Password updates message)

## Shared components
- src/components/HeaderBar.tsx — sticky header with logo and hamburger menu.
- src/components/PrimaryButton.tsx — gradient primary/secondary action button with scale animation.
- src/components/SectionTitle.tsx — reusable section heading + subtitle.
- src/components/CollaborationCard.tsx — horizontal collaboration highlight card.
- src/components/FeatureCard.tsx — feature presentation card with icon.
- src/components/PricingCard.tsx — pricing plan card with feature list.
- src/components/TestimonialCard.tsx — testimonial card with stars and avatar.
- src/components/InputField.tsx — labeled text input with validation state.
- src/components/StatusBadge.tsx — highlighted badge for hero section.

## Design tokens
primary, primaryDark, primaryLight, accent, background, surface, card, border, textPrimary, textSecondary, textDisabled, textInverse, success, warning, error, info, shadowColor.
