// Learn more https://docs.expo.dev/router/reference/static-rendering/#root-html

import { ScrollViewStyleReset } from "expo-router/html";

// This file is web-only and used to configure the root HTML for every
// web page during static rendering. The contents of this function only
// run in Node.js environments and do not have access to the DOM or
// browser APIs.
export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1, shrink-to-fit=no"
        />

        {/*
          Disable body scrolling on web. This makes ScrollView components work closer to how they do on native.
          However, body scrolling is often nice to have for mobile web. If you want to enable it, remove this line.
        */}
        <ScrollViewStyleReset />

        {/* PWA: web app manifest + icons, minimum safe configuration.
            See docs/PHASE4A_CROSS_DEVICE_WEB_PWA_REPORT.md for exactly what
            this does and does not enable per browser/platform. */}
        <link rel="manifest" href="/manifest.webmanifest" />
        <link rel="icon" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/web-icon-512.png" />
        <meta name="theme-color" content="#0B1020" />
        <meta name="mobile-web-app-capable" content="yes" />
        {/* iOS Safari does not read the manifest for "Add to Home Screen" —
            it needs these Apple-specific tags to behave similarly. */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="YACASI" />
      </head>
      <body>{children}</body>
    </html>
  );
}
