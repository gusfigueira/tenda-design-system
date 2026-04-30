# Tenda Design System

Mobile-first design system for the Tenda app.  
Inspired by **Apple HIG** + **iFood** · Font: **SF Pro** · Grid: **8pt** · Primary: `#DF2A23`

---

## Foundations

### Color Tokens

| Token | Value | Usage |
|---|---|---|
| `colors.brand.primary` | `#DF2A23` | CTAs, active states, brand moments |
| `colors.brand.primaryHover` | `#BC1D17` | Hover / pressed on primary |
| `colors.brand.primarySubtle` | `#FEF2F2` | Tinted backgrounds, secondary button fill |
| `colors.text.primary` | `#111827` | Body text, headings |
| `colors.text.secondary` | `#4B5563` | Captions, metadata |
| `colors.text.tertiary` | `#9CA3AF` | Placeholders, disabled |
| `colors.text.inverse` | `#FFFFFF` | Text on brand/dark backgrounds |
| `colors.border.default` | `#E5E7EB` | Inputs, dividers |
| `colors.border.focus` | `#DF2A23` | Input focus ring |
| `colors.border.error` | `#E84747` | Error state border |
| `colors.feedback.successText` | `#15803D` | Success messages |
| `colors.feedback.errorText` | `#B91C1C` | Error messages |
| `colors.feedback.warningText` | `#A16207` | Warning messages |
| `colors.feedback.infoText` | `#1D4ED8` | Info messages |
| `colors.background.primary` | `#FFFFFF` | App background |
| `colors.background.secondary` | `#F9FAFB` | Section backgrounds |

---

### Typography Scale (SF Pro)

| Token | Size | Weight | Line Height | Usage |
|---|---|---|---|---|
| `largeTitle` | 34 | Bold | 41 | Hero titles, onboarding |
| `title1` | 28 | Bold | 34 | Page titles |
| `title2` | 22 | Bold | 28 | Section headers |
| `title3` | 20 | Semibold | 25 | Card headers |
| `headline` | 17 | Semibold | 22 | Row titles, emphasis |
| `body` | 17 | Regular | 22 | Default body text |
| `callout` | 16 | Regular | 21 | Descriptions |
| `subheadline` | 15 | Regular | 20 | Supporting text |
| `footnote` | 13 | Regular | 18 | Metadata, hints |
| `caption1` | 12 | Regular | 16 | Labels, badges |
| `caption2` | 11 | Regular | 13 | Tab labels, micro copy |
| `buttonLg` | 17 | Semibold | 22 | Large button labels |
| `buttonMd` | 15 | Semibold | 20 | Medium button labels |
| `buttonSm` | 13 | Semibold | 18 | Small button labels |

---

### Spacing Scale (8pt grid)

| Token | Value | Usage |
|---|---|---|
| `space.insetXs` | 4px | Tight internal padding |
| `space.insetSm` | 8px | Small component padding |
| `space.insetMd` | 12px | Default component padding |
| `space.insetLg` | 16px | Card padding, screen margins |
| `space.insetXl` | 24px | Section padding |
| `space.inset2xl` | 32px | Large section padding |
| `space.screenHorizontal` | 16px | Default screen safe margin |
| `space.touchTarget` | 44px | Minimum iOS touch target |
| `space.cardPadding` | 16px | Card internal padding |
| `space.sectionGap` | 24px | Gap between page sections |

---

### Border Radius

| Token | Value | Usage |
|---|---|---|
| `radii.button` | 9999 | All buttons (pill shape) |
| `radii.input` | 12px | Text inputs |
| `radii.card` | 16px | Product/establishment cards |
| `radii.cardSm` | 12px | Small cards, thumbnails |
| `radii.sheet` | 24px | Bottom sheet top corners |
| `radii.badge` | 9999 | All badges and chips |
| `radii.toast` | 12px | Toast notifications |
| `radii.avatar` | 9999 | User avatars |
| `radii.image` | 12px | Product images |

---

## Components

### Button

```tsx
import { Button } from '@tenda/design-system';

// Primary (solid red — main CTAs)
<Button label="Adicionar ao carrinho" onPress={handlePress} />

// Secondary (outlined — supporting actions)
<Button label="Ver mais" variant="secondary" onPress={handlePress} />

// Ghost (no background — tertiary actions)
<Button label="Cancelar" variant="ghost" onPress={handlePress} />

// Danger
<Button label="Remover" variant="danger" onPress={handlePress} />

// Sizes
<Button label="Comprar" size="lg" />  // 52h — default
<Button label="Comprar" size="md" />  // 44h
<Button label="Comprar" size="sm" />  // 36h

// Loading state
<Button label="Processando..." loading />

// Disabled
<Button label="Indisponível" disabled />
```

**States:** default → pressed (scale 0.97 + darker bg) → disabled (muted colors) → loading (spinner)

---

### Input Field

```tsx
import { InputField } from '@tenda/design-system';

// Default
<InputField label="E-mail" value={email} onChangeText={setEmail} />

// With hint
<InputField label="CPF" hint="Somente números" value={cpf} onChangeText={setCpf} />

// Error state
<InputField label="Senha" error="Senha incorreta" secureTextEntry />

// With icons
<InputField
  label="Buscar produtos"
  leftIcon={<SearchIcon />}
  rightElement={<ClearButton />}
/>
```

**States:** default (gray border) → focused (red border + floating label) → error (red border + error message)

---

### Toggle

```tsx
import { Toggle } from '@tenda/design-system';

<Toggle
  value={notifications}
  onValueChange={setNotifications}
  accessibilityLabel="Ativar notificações"
/>

// Small
<Toggle value={enabled} onValueChange={setEnabled} size="sm" />
```

---

### Navigation Bar

```tsx
import { NavigationBar } from '@tenda/design-system';

// Standard (inline title)
<NavigationBar title="Meu Carrinho" onBack={goBack} />

// Large title
<NavigationBar title="Início" variant="large" />

// Modal (with close button)
<NavigationBar title="Detalhes" variant="modal" onClose={dismiss} />

// Custom actions
<NavigationBar
  title="Buscar"
  leftAction={<BackButton />}
  rightAction={<FilterButton />}
/>
```

---

### Tab Bar

```tsx
import { TabBar } from '@tenda/design-system';

const TABS = [
  { key: 'home',    label: 'Início',    icon: <HomeIcon />,    activeIcon: <HomeIconFilled /> },
  { key: 'search',  label: 'Buscar',    icon: <SearchIcon /> },
  { key: 'orders',  label: 'Pedidos',   icon: <OrderIcon />,   badge: 2 },
  { key: 'profile', label: 'Perfil',    icon: <ProfileIcon /> },
];

<TabBar tabs={TABS} activeTab={activeTab} onTabPress={setActiveTab} />
```

---

### Bottom Sheet

```tsx
import { BottomSheet } from '@tenda/design-system';

<BottomSheet
  visible={sheetVisible}
  onDismiss={() => setSheetVisible(false)}
  title="Opções de entrega"
>
  <DeliveryOptions />
</BottomSheet>
```

Supports **swipe-to-dismiss** and **backdrop tap to close**.

---

### Toast

```tsx
import { Toast } from '@tenda/design-system';

// Success
<Toast visible={toastVisible} message="Produto adicionado!" variant="success" onDismiss={() => setToastVisible(false)} />

// Error with action
<Toast
  visible={visible}
  message="Erro ao processar pagamento"
  variant="error"
  action={{ label: 'Tentar novamente', onPress: retry }}
  onDismiss={dismiss}
/>
```

**Variants:** `success` · `error` · `warning` · `info` · `default`  
Auto-dismisses after 3.5s by default.

---

### Skeleton Screen

```tsx
import { Skeleton, SkeletonProductCard, SkeletonEstablishmentCard } from '@tenda/design-system';

// Primitive
<Skeleton width="80%" height={16} />
<Skeleton width={120} height={120} radius={60} />

// Preset — product grid loading
{loading && (
  <FlatList data={[1,2,3,4]} renderItem={() => <SkeletonProductCard />} />
)}

// Preset — feed loading
{loading && <SkeletonEstablishmentCard />}
```

---

### Product Card

```tsx
import { ProductCard } from '@tenda/design-system';

<ProductCard
  name="Arroz Integral Camil 1kg"
  price={8.99}
  originalPrice={12.99}
  image={{ uri: 'https://...' }}
  badge="20% OFF"
  badgeVariant="error"
  onPress={() => openProduct(id)}
  onAddToCart={() => addToCart(id)}
/>
```

---

### Establishment Card

```tsx
import { EstablishmentCard } from '@tenda/design-system';

<EstablishmentCard
  name="Supermercado Tenda"
  heroImage={{ uri: 'https://...' }}
  logoImage={{ uri: 'https://...' }}
  rating={4.8}
  reviewCount={1240}
  deliveryTime="25-40 min"
  deliveryFee={0}
  tags={['Supermercado', 'Hortifruti', 'Bebidas']}
  isOpen={true}
  onPress={() => openStore(id)}
/>
```

---

### Badge

```tsx
import { Badge } from '@tenda/design-system';

<Badge label="Novo" variant="brand" />
<Badge label="Entrega grátis" variant="success" dot />
<Badge label="Indisponível" variant="neutral" />
<Badge label="Promoção" variant="error" size="lg" />
```

**Variants:** `brand` · `success` · `warning` · `error` · `info` · `neutral` · `outline`

---

### Empty State

```tsx
import { EmptyState, emptyStatePresets } from '@tenda/design-system';

// With preset
<EmptyState
  {...emptyStatePresets.cart}
  primaryAction={{ label: 'Explorar produtos', onPress: goToHome }}
/>

// Custom
<EmptyState
  emoji="🔍"
  title="Nenhum resultado para "arroz""
  description="Tente buscar com outras palavras."
  primaryAction={{ label: 'Limpar busca', onPress: clearSearch }}
  secondaryAction={{ label: 'Ver tudo', onPress: showAll, variant: 'ghost' }}
/>
```

**Presets:** `cart` · `search` · `orders` · `favorites` · `error` · `offline`

---

## Shadows / Elevation

| Token | Elevation | Usage |
|---|---|---|
| `shadows.none` | 0 | Flat elements |
| `shadows.xs` | 1 | Subtle lift (badges) |
| `shadows.sm` | 2 | Cards, inputs |
| `shadows.md` | 4 | Dropdowns, popovers |
| `shadows.lg` | 8 | Floating buttons |
| `shadows.xl` | 12 | Modals |
| `shadows.sheet` | 16 | Bottom sheet |

---

## Motion

| Token | Duration | Usage |
|---|---|---|
| `duration.fast` | 100ms | Button press feedback |
| `duration.normal` | 200ms | Component transitions |
| `duration.slow` | 300ms | Screen transitions |
| `transition.buttonPress` | 100ms standard | Pressable scale |
| `transition.sheetOpen` | 300ms decelerate | Bottom sheet entry |
| `transition.toastEnter` | 200ms decelerate | Toast slide-in |

---

## Design Principles

1. **Red means action** — `#DF2A23` is reserved for primary CTAs and key brand moments. Don't use red for destructive actions — use it for progress.
2. **SF Pro, always** — Never substitute the system font. Trust the platform.
3. **8pt or nothing** — All spacing must be a multiple of 8 (or 4 for fine-grained cases). No arbitrary values.
4. **44pt minimum touch targets** — Every tappable element must meet iOS accessibility guidelines.
5. **Pill buttons** — All buttons use `borderRadius: 9999` (iFood-style). Cards use rounded rectangles.
6. **Elevation tells hierarchy** — Use shadow tokens, not custom shadows. Higher elevation = more prominent.
