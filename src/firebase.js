import AsyncStorage from "@react-native-async-storage/async-storage";
import { getApps, initializeApp } from "firebase/app";
import {
  browserLocalPersistence,
  getAuth,
  getReactNativePersistence,
  indexedDBLocalPersistence,
  initializeAuth,
  setPersistence,
} from "firebase/auth";
import { Platform } from "react-native";

const firebaseConfig = {
  apiKey: "AIzaSyDkIRf0VZBv3jBw43hbofbxaKXq020qVlM",
  authDomain: "loginfirebase-9cb5d.firebaseapp.com",
  projectId: "loginfirebase-9cb5d",
  storageBucket: "loginfirebase-9cb5d.firebasestorage.app",
  messagingSenderId: "935340056457",
  appId: "1:935340056457:web:5a1aa8a1d30a3d85f68b58",
  measurementId: "G-F1JEEXEJ5B",
};

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);

let auth;
if (Platform.OS === "web") {
  auth = getAuth(app);

  setPersistence(auth, indexedDBLocalPersistence).catch(() =>
    setPersistence(auth, browserLocalPersistence)
  );
} else {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
}

export { app, auth };
