import { company } from "@/data/company";

export default function ErrorRecovery({ heading }: { heading: string }) {
  return (
    <section
      lang="de"
      aria-labelledby="error-heading"
      style={{
        maxWidth: "38rem",
        margin: "0 auto",
        padding: "clamp(7rem, 15vh, 12rem) 1.25rem 4rem",
        fontFamily: "system-ui, sans-serif",
        lineHeight: 1.5,
      }}
    >
      <h1
        id="error-heading"
        style={{ fontSize: "clamp(1.75rem, 5vw, 2.5rem)", lineHeight: 1.2 }}
      >
        {heading}
      </h1>
      <p style={{ margin: "1.25rem 0" }}>
        Sie erreichen Rohrreinigung Kraft für Amberg auch telefonisch unter{" "}
        <a
          href={`tel:${company.contact.phone}`}
          style={{ whiteSpace: "nowrap", textDecoration: "underline" }}
        >
          {company.contact.phoneDisplay}
        </a>
        .
      </p>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "1.25rem",
        }}
      >
        <button
          type="button"
          onClick={() => window.location.reload()}
          style={{
            border: 0,
            borderRadius: "0.5rem",
            padding: "0.75rem 1rem",
            background: "#075985",
            color: "#ffffff",
            font: "inherit",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Erneut versuchen
        </button>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Recover with a full navigation even if the Next.js router has failed. */}
        <a href="/" style={{ textDecoration: "underline" }}>
          Zur Startseite
        </a>
      </div>
    </section>
  );
}
