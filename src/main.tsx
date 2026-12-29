// import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import { router } from "./Features/router/Router.tsx";
import { Provider } from "react-redux";
import { persistor, store } from "./redux/store.ts";
import { PersistGate } from "redux-persist/integration/react";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";
import { addCollection } from "@iconify/react";
import icons from "./site/icons.json";

// Icons ship with the site, so no other company is contacted to draw them.
icons.forEach((set) => addCollection(set as unknown as Parameters<typeof addCollection>[0]));

createRoot(document.getElementById("root")!).render(
  // <StrictMode>
  <GoogleReCaptchaProvider
    reCaptchaKey={import.meta.env.VITE_GOOGLE_RECAPTCHA_SITE_KEY}
    scriptProps={{
      async: true,
      defer: true,
      appendTo: "head"
    }}
  >
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <RouterProvider router={router}></RouterProvider>
      </PersistGate>
    </Provider>
  </GoogleReCaptchaProvider>
  // </StrictMode>
);
