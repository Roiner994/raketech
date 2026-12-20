import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import {
  connectFirestoreEmulator,
  doc,
  getFirestore,
  setDoc,
} from "firebase/firestore";

function requireEnv(name) {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(
      `Falta la variable de entorno ${name}. Ejecuta con: node --env-file=apps/storefront-physical/.env.local scripts/seed_firestore.mjs`
    );
  }
  return value;
}

const isEmulator = Boolean(process.env.FIRESTORE_EMULATOR_HOST);
if (!isEmulator && process.env.ALLOW_PROD_SEED !== "true") {
  console.error(
    "Abortado por seguridad: para poblar Firestore fuera del emulador debes pasar ALLOW_PROD_SEED=true junto con SEED_ADMIN_EMAIL y SEED_ADMIN_PASSWORD."
  );
  process.exit(1);
}

const firebaseConfig = {
  apiKey: requireEnv("NEXT_PUBLIC_FIREBASE_API_KEY"),
  authDomain: requireEnv("NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN"),
  projectId: requireEnv("NEXT_PUBLIC_FIREBASE_PROJECT_ID"),
  storageBucket: requireEnv("NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET"),
  messagingSenderId: requireEnv("NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID"),
  appId: requireEnv("NEXT_PUBLIC_FIREBASE_APP_ID"),
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

if (isEmulator) {
  const [host, portStr] = process.env.FIRESTORE_EMULATOR_HOST.split(":");
  connectFirestoreEmulator(db, host || "127.0.0.1", Number(portStr) || 8080);
  console.log(`Conectado al emulador de Firestore en ${host}:${portStr}`);
}

const products = [
  {
    id: "prod_physical_ps5_stand",
    title: "Base de Pared para PS5",
    type: "physical",
    category: "Soportes Consola",
    material: "PLA+",
    price: 14.99,
    description:
      "Soporte de pared robusto y minimalista diseñado específicamente para PS5.",
    imageUrl: "/images/ps5_3d_stand.png",
    gallery: ["/images/ps5_3d_stand.png"],
    stock: 15,
    featured: true,
  },
  {
    id: "prod_physical_xbox_stand",
    title: "Soporte de Controles Xbox",
    type: "physical",
    category: "Accesorios Mandos",
    material: "PLA+",
    price: 9.99,
    description:
      "Mantén tus controles organizados y siempre a mano en tu escritorio.",
    imageUrl: "/images/xbox_stand.png",
    gallery: ["/images/xbox_stand.png"],
    stock: 12,
    featured: false,
  },
  {
    id: "prod_physical_headphone_stand",
    title: "Soporte para Audífonos",
    type: "physical",
    category: "Desktop",
    material: "PETG",
    price: 12.5,
    description:
      "Base ancha de alta estabilidad para proteger las almohadillas de tus audífonos.",
    imageUrl: "/images/headphone_stand.png",
    gallery: ["/images/headphone_stand.png"],
    stock: 10,
    featured: true,
  },
];

async function seed() {
  if (!isEmulator) {
    const email = requireEnv("SEED_ADMIN_EMAIL");
    const password = requireEnv("SEED_ADMIN_PASSWORD");
    const auth = getAuth(app);
    await signInWithEmailAndPassword(auth, email, password);
    console.log(`Autenticado como ${email}`);
  }

  console.log("Iniciando seed de catálogo 3D...");
  for (const product of products) {
    const { id, ...data } = product;
    await setDoc(doc(db, "products", id), data, { merge: true });
    console.log(`Seeded products/${id}`);
  }

  await setDoc(
    doc(db, "storefrontSettings", "physical"),
    { theme: "dark" },
    { merge: true }
  );
  console.log("Seeded storefrontSettings/physical");

  console.log("Seed completado.");
  process.exit(0);
}

seed().catch((error) => {
  console.error("Error ejecutando seed:", error);
  process.exit(1);
});
