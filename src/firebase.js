import { getApp, getApps, initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBefTMA1g1NIO5-PXn1Gq8ErZAXpvd1mq0",
  authDomain: "alberto-watch-company.firebaseapp.com",
  projectId: "alberto-watch-company",
  storageBucket: "alberto-watch-company.firebasestorage.app",
  messagingSenderId: "346343271527",
  appId: "1:346343271527:web:885ca91d0db4113a6578c2",
  measurementId: "G-SWMSM777T3",
};

export const firebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const analyticsPromise =
  typeof window === "undefined"
    ? Promise.resolve(null)
    : isSupported()
        .then((supported) => (supported ? getAnalytics(firebaseApp) : null))
        .catch(() => null);
