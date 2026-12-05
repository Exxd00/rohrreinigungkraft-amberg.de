"use client";

import ErrorRecovery from "@/components/ErrorRecovery";

export default function GlobalError() {
  return (
    <html lang="de">
      <head>
        <title>
          Website vorübergehend nicht verfügbar | Rohrreinigung Kraft Amberg
        </title>
        <meta name="robots" content="noindex" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body style={{ margin: 0, background: "#f8fafc", color: "#0f172a" }}>
        <main>
          <ErrorRecovery
            heading="Die Website ist vorübergehend nicht verfügbar."
          />
        </main>
      </body>
    </html>
  );
}
