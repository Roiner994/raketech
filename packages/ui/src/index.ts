// ─── Design Tokens ───────────────────────────────────────────────────────────
export { colors } from './tokens/colors';
export type { ColorToken } from './tokens/colors';

// ─── Primitives ──────────────────────────────────────────────────────────────
export { Button } from './components/ui/Button';
export type { ButtonVariant, ButtonSize } from './components/ui/Button';

export { Input } from './components/ui/Input';
export { Select } from './components/ui/Select';
export { Badge } from './components/ui/Badge';
export type { BadgeVariant } from './components/ui/Badge';

export { Toggle } from './components/ui/Toggle';

// ─── Storefront Components ───────────────────────────────────────────────────
export { StorefrontHeader } from './components/StorefrontHeader';
export type { StorefrontNavLink } from './components/StorefrontHeader';
export { StorefrontProductGrid } from './components/StorefrontProductGrid';
export type { StorefrontProductGridProps, StorefrontGridProduct } from './components/StorefrontProductGrid';
export { StorefrontThemeLoadingShell } from './components/StorefrontThemeLoadingShell';
export { ProductDetailView } from './components/ProductDetailView';
export type { ProductDetailViewProps, ProductDetail } from './components/ProductDetailView';
export { StorefrontFooter } from './components/StorefrontFooter';
export type { StorefrontFooterColumn, SocialLink } from './components/StorefrontFooter';
export { CartDrawer } from './components/CartDrawer';

// ─── Admin Components ────────────────────────────────────────────────────────
export { AdminSidebar } from './components/AdminSidebar';
export type { SidebarLink } from './components/AdminSidebar';

export { StatsCard } from './components/StatsCard';
export { DataTable } from './components/DataTable';
export type { TableProduct } from './components/DataTable';

export { LoginCard } from './components/LoginCard';
export { ProductFormModal } from './components/ProductFormModal';
export type { ProductFormValues, ProductFormType } from './components/ProductFormModal';

// ─── Feedback ────────────────────────────────────────────────────────────────
export { ToastList } from './components/Toast';

// ─── Hooks ───────────────────────────────────────────────────────────────────
export { useCart } from './hooks/useCart';
export type { CartItem, UseCartReturn } from './hooks/useCart';

export { useToast } from './hooks/useToast';
export type { Toast, ToastVariant, UseToastReturn } from './hooks/useToast';

// ─── Storefront Theme ────────────────────────────────────────────────────────
export {
  DEFAULT_STOREFRONT_THEME,
  STOREFRONT_SETTINGS_COLLECTION,
  isStorefrontTheme,
  resolveStorefrontTheme,
} from './lib/storefrontTheme';
export type { StorefrontId, StorefrontTheme } from './lib/storefrontTheme';

// ─── Product images & HTML sanitization ──────────────────────────────────────
export {
  isUnusableProductImageUrl,
  resolveProductGallery,
  resolveProductImageUrl,
} from './lib/productImageUrl';
export { sanitizeRichHtml } from './lib/sanitizeHtml';
