'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ProductEditorPage } from '@/components/ProductEditorPage';

export default function NewProductPage() {
  const params = useParams();
  const router = useRouter();
  const productType = params.type as string;

  useEffect(() => {
    if (productType !== 'physical') {
      router.replace('/dashboard/physical');
    }
  }, [productType, router]);

  if (productType !== 'physical') {
    return null;
  }

  return <ProductEditorPage productType="physical" />;
}
