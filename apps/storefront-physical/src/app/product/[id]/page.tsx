'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import {
  ProductDetailView,
  StorefrontHeader,
  StorefrontFooter,
  CartDrawer,
  StorefrontThemeLoadingShell,
  ToastList,
  useCart,
  useToast,
} from '@raketech/ui';
import { NAV_LINKS, mapPhysicalFirestoreProduct } from '@/lib/products';
import {
  STORE_DESCRIPTION,
  STORE_FOOTER_COLUMNS,
  STORE_NAME,
  STORE_SOCIAL_LINKS,
  STORE_SUBTITLE,
  WHATSAPP_NUMBER,
} from '@/lib/storeConfig';
import type { ProductDetail } from '@raketech/ui';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const cart = useCart();
  const toast = useToast();

  const id = params.id as string;

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setIsLoading(true);
        const docRef = doc(db, 'products', id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists() && docSnap.data().type === 'physical') {
          setProduct(mapPhysicalFirestoreProduct(docSnap.id, docSnap.data()));
        } else {
          setProduct(null);
        }
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setIsLoading(false);
      }
    };
    if (id) {
      void fetchProduct();
    }
  }, [id]);

  const handleAdd = (qty: number, variant?: string) => {
    if (!product) return;

    cart.addItem({
      id: product.id,
      title: product.name,
      price: product.price,
      type: 'physical',
      image: product.image,
      quantity: qty,
      variant,
    });

    toast.showToast('Producto agregado al carrito', {
      description: `${qty}x ${product.name}${variant ? ` (${variant})` : ''}`,
      variant: 'success',
    });
  };

  return (
    <>
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart.items}
        onRemove={cart.removeItem}
        onUpdateQuantity={cart.updateQuantity}
        total={cart.total}
        whatsappNumber={WHATSAPP_NUMBER}
        storeName={STORE_NAME}
      />

      <main className="min-h-screen bg-[var(--bg-primary)]">
        <StorefrontHeader
          links={NAV_LINKS}
          cartCount={cart.itemCount}
          cartTotal={cart.total}
          onCartClick={() => setIsCartOpen(true)}
          brandHref="/"
          welcomeMessage={{
            title: STORE_NAME,
            subtitle: STORE_SUBTITLE,
          }}
          brandMark={
            <Image
              src="/images/raketech_logo.png"
              alt="Raketech 3D Logo"
              width={44}
              height={44}
              className="object-contain rounded-xl"
            />
          }
        />

        <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
          {isLoading ? (
            <StorefrontThemeLoadingShell title="Cargando producto 3D" />
          ) : !product ? (
            <div className="flex flex-col items-center justify-center py-24">
              <h1 className="text-4xl font-black text-[var(--text-primary)]">
                Producto no encontrado
              </h1>
              <button
                onClick={() => router.push('/')}
                className="mt-6 flex items-center gap-2 text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
              >
                <ArrowLeft className="h-5 w-5" />
                Volver a la tienda
              </button>
            </div>
          ) : (
            <>
              <button
                onClick={() => router.push('/')}
                className="group mb-8 flex items-center gap-2 text-sm font-bold text-[var(--text-muted)] transition-all hover:text-[var(--text-primary)]"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--surface-back-button)] transition-colors group-hover:bg-[var(--surface-back-button-hover)]">
                  <ArrowLeft className="h-4 w-4" />
                </div>
                Volver al Catálogo
              </button>

              <ProductDetailView
                product={product}
                onAddToCart={(_, qty, variant) => handleAdd(qty, variant)}
                isPage
              />
            </>
          )}
        </div>

        <StorefrontFooter
          storeName={STORE_NAME}
          subtitle={STORE_SUBTITLE}
          description={STORE_DESCRIPTION}
          whatsappNumber={WHATSAPP_NUMBER}
          socialLinks={STORE_SOCIAL_LINKS}
          brandMark={
            <Image
              src="/images/raketech_logo.png"
              alt="Raketech 3D Logo"
              width={56}
              height={56}
              className="object-contain rounded-xl"
            />
          }
          columns={STORE_FOOTER_COLUMNS}
        />
      </main>

      <ToastList toasts={toast.toasts} onDismiss={toast.dismissToast} />
    </>
  );
}
