/* ============================================
   CONFIGURACIÓN DE FIREBASE Y USUARIOS
   ============================================ */

import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getDatabase } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js';

// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyC-pkAWkuqYcyR8RTDHD73lD-sn5BlOLNI",
  authDomain: "registro-de-pasajeros-e0c16.firebaseapp.com",
  projectId: "registro-de-pasajeros-e0c16",
  storageBucket: "registro-de-pasajeros-e0c16.firebasestorage.app",
  messagingSenderId: "342680639824",
  appId: "1:342680639824:web:9e83c03877be3a610fb455"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Usuarios de prueba del sistema
const usuarios = {
    admin: { 
        password: 'admin123', 
        role: 'admin', 
        nombre: 'Administrador' 
    },
    chofer1: { 
        password: 'chofer123', 
        role: 'chofer', 
        nombre: 'Juan Pérez', 
        id: 'chofer1' 
    },
    chofer2: { 
        password: 'chofer123', 
        role: 'chofer', 
        nombre: 'María García', 
        id: 'chofer2' 
    },
    chofer3: { 
        password: 'chofer123', 
        role: 'chofer', 
        nombre: 'Carlos López', 
        id: 'chofer3' 
    }
};

// Variables globales compartidas - IMPORTANTE: Se exportan para todos los módulos
window.appState = {
    currentUser: null,
    viajes: [],
    pasajeros: []
};

// Exportar para uso en otros módulos
export { database, usuarios };