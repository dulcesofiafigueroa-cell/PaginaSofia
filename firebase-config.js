  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-analytics.js";

  const firebaseConfig = {
    apiKey: "AIzaSyBCntUzR2AS0TJUq3t3CmzOHH101NJIw54",
    authDomain: "mi-pagina-web-personal-2bea0.firebaseapp.com",
    projectId: "mi-pagina-web-personal-2bea0",
    storageBucket: "mi-pagina-web-personal-2bea0.firebasestorage.app",
    messagingSenderId: "419441978856",
    appId: "1:419441978856:web:8cefe60d626ed30398085d",
    measurementId: "G-1J93W3QH4Q"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  export const db = getFirestore(app);