import React from 'react';
import { Provider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { Platform } from 'react-native';
import { store } from './src/store';
import AppNavigator from './src/navigation/AppNavigator';

// #region agent log
fetch('http://127.0.0.1:7242/ingest/92a971f8-99b2-4e89-b400-d793f8ce96e4',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'App.js:12',message:'App entry point - platform check',data:{platform:Platform.OS,isWeb:Platform.OS==='web'},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
// #endregion

// Conditionally import Stripe only on native platforms
let StripeProvider = ({ children }) => children; // Default no-op provider
if (Platform.OS !== 'web') {
  try {
    const stripe = require('@stripe/stripe-react-native');
    StripeProvider = stripe.StripeProvider;
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/92a971f8-99b2-4e89-b400-d793f8ce96e4',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'App.js:20',message:'StripeProvider loaded for native',data:{platform:Platform.OS},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
    // #endregion
  } catch (error) {
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/92a971f8-99b2-4e89-b400-d793f8ce96e4',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'App.js:25',message:'StripeProvider import failed',data:{error:error.message,platform:Platform.OS},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
    // #endregion
  }
} else {
  // #region agent log
  fetch('http://127.0.0.1:7242/ingest/92a971f8-99b2-4e89-b400-d793f8ce96e4',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'App.js:30',message:'Using no-op StripeProvider for web',data:{platform:Platform.OS},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
  // #endregion
}

const STRIPE_PUBLISHABLE_KEY = process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY || 'pk_test_placeholder';

export default function App() {
  // #region agent log
  fetch('http://127.0.0.1:7242/ingest/92a971f8-99b2-4e89-b400-d793f8ce96e4',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'App.js:38',message:'App component rendering',data:{platform:Platform.OS,hasStripe:StripeProvider.name!=='children'},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{});
  // #endregion
  
  return (
    <StripeProvider publishableKey={STRIPE_PUBLISHABLE_KEY}>
      <Provider store={store}>
        {/* #region agent log */}
        {(() => { fetch('http://127.0.0.1:7242/ingest/92a971f8-99b2-4e89-b400-d793f8ce96e4',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'App.js:43',message:'Redux Provider rendering',data:{hasStore:!!store},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{}); return null; })()}
        {/* #endregion */}
        <NavigationContainer>
          {/* #region agent log */}
          {(() => { fetch('http://127.0.0.1:7242/ingest/92a971f8-99b2-4e89-b400-d793f8ce96e4',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'App.js:46',message:'NavigationContainer rendering',data:{},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{}); return null; })()}
          {/* #endregion */}
          <AppNavigator />
        </NavigationContainer>
      </Provider>
    </StripeProvider>
  );
}

