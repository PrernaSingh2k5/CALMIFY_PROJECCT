<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey :{ "AIzaSyCjHQOcQZRaNboZojsSEtpFNtRJfFM2Dmo"},
    authDomain: {"clamify-15dde.firebaseapp.com"},
    projectId: "clamify-15dde",
    storageBucket: "clamify-15dde.firebasestorage.app",
    messagingSenderId: "507258760353",
    appId: "1:507258760353:web:712dbfe7d4925c5145d4e0",
    measurementId: "G-63MMCCJERF"
  };

  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
</script>