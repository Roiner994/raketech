"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  CartDrawer,
  StorefrontFooter,
  StorefrontHeader,
  StorefrontProductGrid,
  StorefrontThemeLoadingShell,
  ToastList,
  useCart,
  useToast,
} from "@raketech/ui";
import { useRouter } from "next/navigation";
import { NAV_LINKS, mapPhysicalFirestoreProduct } from "@/lib/products";
import {
  STORE_DESCRIPTION,
  STORE_FOOTER_COLUMNS,
  STORE_NAME,
  STORE_SOCIAL_LINKS,
  STORE_SUBTITLE,
  WHATSAPP_NUMBER,
} from "@/lib/storeConfig";
import type { StorefrontGridProduct, ProductDetail } from "@raketech/ui";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function PhysicalCatalogPage() {
  const router = useRouter();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [physicalProducts, setPhysicalProducts] = useState<ProductDetail[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const cart = useCart();
  const toast = useToast();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const q = query(collection(db, "products"), where("type", "==", "physical"));
        const querySnapshot = await getDocs(q);
        const products: ProductDetail[] = [];
        querySnapshot.forEach((productDoc) => {
          products.push(mapPhysicalFirestoreProduct(productDoc.id, productDoc.data()));
        });
        setPhysicalProducts(products);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setIsLoading(false);
      }
    };
    void fetchProducts();
  }, []);

  const handleAdd = (product: StorefrontGridProduct, quantity: number = 1, variant?: string) => {
    cart.addItem({
      id: product.id,
      title: product.name,
      price: product.price,
      type: "physical",
      image: product.image,
      quantity,
      variant,
    });

    toast.showToast("Producto agregado al carrito", {
      description: `${quantity}x ${product.name}${variant ? ` (${variant})` : ""}`,
      variant: "success",
    });
  };

  if (isLoading) {
    return <StorefrontThemeLoadingShell title="Cargando catálogo 3D" />;
  }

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

      <main className="min-h-screen">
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

        <div className="mx-auto max-w-[1640px] px-4 py-8 sm:px-6 lg:px-8">
          <StorefrontProductGrid
            title="Todos los Accesorios"
            subtitle="Explora nuestro catálogo completo de accesorios y bases 3D."
            products={physicalProducts}
            onAddToCart={handleAdd}
            onViewDetail={(p) => router.push(`/product/${p.id}`)}
          />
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
