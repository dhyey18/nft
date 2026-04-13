// i18n
import './locales/i18n';

// highlight
import './utils/highlight';

// scroll bar
import 'simplebar/src/simplebar.css';

// lightbox
import 'react-image-lightbox/style.css';

// map
import 'mapbox-gl/dist/mapbox-gl.css';

// editor
import 'react-quill/dist/quill.snow.css';

// slick-carousel
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

// lazy image
import 'react-lazy-load-image-component/src/effects/blur.css';
import 'react-lazy-load-image-component/src/effects/opacity.css';
import 'react-lazy-load-image-component/src/effects/black-and-white.css';

import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Provider as ReduxProvider } from 'react-redux';
import { PersistGate } from 'redux-persist/lib/integration/react';
// @mui
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers';
// redux
import { store, persistor } from './redux/store';
// contexts
import { SettingsProvider } from './contexts/SettingsContext';
import { CollapseDrawerProvider } from './contexts/CollapseDrawerContext';

// Check our docs
// https://docs-minimals.vercel.app/authentication/ts-version

import { AuthProvider } from './contexts/JWTContext';
// import { AuthProvider } from './contexts/Auth0Context';
// import { AuthProvider } from './contexts/FirebaseContext';
// import { AuthProvider } from './contexts/AwsCognitoContext';

//
import App from './App';
import * as serviceWorkerRegistration from './serviceWorkerRegistration';
import reportWebVitals from './reportWebVitals';
// ----------------------------------------------------------------------
window.SKEPTIC_CONNECT_NETWORK = 'mainnet';
window.SKEPTIC_CONNECT_CHAIN = 'ethereum';
window.SKEPTIC_CONNECT_SERVICES_BASE_URL = 'https://skeptic.thekiss.art/skeptic/v1';
window.servicesURL = 'https://services.thekiss.art/arteq/thekiss/v1';
window.rcSiteKey = '6LfJSDceAAAAAPLNlczwZMQbOXbATkOZiW0u0GA3';
window.DISABLE_RECAPTCHA = false;

window.SKEPTIC_CONNECT_SIGN_MESSAGE = '\nWelcome to The Kiss admin panel!\n\nEnjoy the NFT world!';

// ----------------------------------------------------------------------

const root = ReactDOM.createRoot(document.getElementById('root'));

fetch('/config.json')
  .then(async (resp) => {
    const config = await resp.json();
    window.SKEPTIC_CONNECT_CHAIN = config.chain;
    window.SKEPTIC_CONNECT_NETWORK = config.network;
    window.SKEPTIC_CONNECT_SERVICES_BASE_URL = config.skepticServicesURL;
    window.servicesURL = config.servicesURL;
    window.operationMode = config.operationMode;
    window.rcSiteKey = config.rcSiteKey;
    window.unzerPublicKey = config.unzerPublicKey;
    window.artDropContract = config.artDropContract;
    if (window.location.href.indexOf('search') === -1) {
      // eslint-disable-next-line new-cap
      window.unzerInstance = new window.unzer(window.unzerPublicKey, {
        locale: 'en-US',
      });
    }
  })
  .catch(() => {
    // eslint-disable-next-line no-console
    console.log('Default settings loaded');
  })
  .finally(() => {
    root.render(
      <AuthProvider>
        <HelmetProvider>
          <ReduxProvider store={store}>
            <PersistGate loading={null} persistor={persistor}>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <SettingsProvider>
                  <CollapseDrawerProvider>
                    <BrowserRouter>
                      <App />
                    </BrowserRouter>
                  </CollapseDrawerProvider>
                </SettingsProvider>
              </LocalizationProvider>
            </PersistGate>
          </ReduxProvider>
        </HelmetProvider>
      </AuthProvider>
    );
  });

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://cra.link/PWA
serviceWorkerRegistration.unregister();

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
