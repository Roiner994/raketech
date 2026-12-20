'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ProductEditorPage } from '@/components/ProductEditorPage';

export default function EditProductPage() {
  const params = useParams();
  const router = useRouter();
  const productType = params.type as string;
  const productId = params.id as string;

  useEffect(() => {
    if (productType !== 'physical') {
      router.replace('/dashboard/physical');
    }
  }, [productType, router]);

  if (productType !== 'physical') {
    return null;
  }

  return <ProductEditorPage productType="physical" productId={productId} />;
}
