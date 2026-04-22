"use client";

import { FormEvent, useRef, useState } from "react";
import s from "./Newsletter.module.css";

/* ------------------------------------------------------------------ */
/*  Newsletter inline — email capture mid-page                         */
/*  2-column layout: editorial pitch left, form right.                 */
/* ------------------------------------------------------------------ */

export default function Newsletter() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot check
    if (data.get("website")) return;

    setStatus("loading");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        body: data,
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <aside
      className={s.nlinline}
      aria-labelledby="nl-heading"
    >
      <div className={s.inner}>
        {/* --- Left column: editorial pitch --- */}
        <div className={s.pitch}>
          <div className={s.kicker}>
            <span className={s.stamp}>&Eacute;dition du dimanche</span>
            <span className={s.num} aria-label="Numero 42">
              N&deg; 42
            </span>
          </div>

          <h2 id="nl-heading" className={s.heading}>
            Un r&eacute;cit <em>qu&rsquo;on a aim&eacute;</em>.<br />
            Trois qu&rsquo;on <em>n&rsquo;a pas pu</em> publier.
          </h2>

          <p className={s.deck}>
            Chaque dimanche matin, la r&eacute;dac vous envoie sa
            s&eacute;lection personnelle &mdash; et les coulisses des
            histoires qu&rsquo;on a choisi de garder pour nous.
            <span className={s.signature}>
              &mdash; La r&eacute;daction d&rsquo;Origines
            </span>
          </p>

          {/* Social proof */}
          <div className={s.proof} aria-label="Preuve sociale">
            <div className={s.avatars} aria-hidden="true">
              <span
                className={s.avatar}
                style={{ "--av-color": "#7B5CD6" } as React.CSSProperties}
              />
              <span
                className={s.avatar}
                style={{ "--av-color": "#E67839" } as React.CSSProperties}
              />
              <span
                className={s.avatar}
                style={{ "--av-color": "#2E9B74" } as React.CSSProperties}
              />
              <span
                className={s.avatar}
                style={{ "--av-color": "#5A66D6" } as React.CSSProperties}
              />
            </div>
            <span className={s.proofText}>
              D&eacute;j&agrave; <strong>4 827 lecteurs</strong> chaque
              dimanche.
            </span>
          </div>
        </div>

        {/* --- Right column: form --- */}
        <div className={s.formWrap}>
          <form
            ref={formRef}
            className={s.form}
            action="/api/subscribe"
            method="post"
            noValidate
            aria-describedby="nl-helper"
            onSubmit={handleSubmit}
          >
            {/* Honeypot invisible */}
            <label className={s.honeypot} aria-hidden="true">
              Ne pas remplir
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
              />
            </label>

            <div className={s.field}>
              <label htmlFor="nl-email" className={s.label}>
                Votre adresse email
              </label>
              <div className={s.inputRow}>
                <input
                  id="nl-email"
                  type="email"
                  name="email"
                  placeholder="votre@email.fr"
                  required
                  autoComplete="email"
                  inputMode="email"
                  className={s.input}
                />
                <button
                  type="submit"
                  className={s.submit}
                  disabled={status === "loading"}
                >
                  <span className={s.submitLabel}>
                    {status === "loading" ? "..." : "S\u2019abonner"}
                  </span>
                  <span className={s.submitArrow} aria-hidden="true">
                    &rarr;
                  </span>
                </button>
              </div>
            </div>

            <p id="nl-helper" className={s.helper}>
              <span className={s.check} aria-hidden="true">
                &#10003;
              </span>
              Gratuit &middot; <span>D&eacute;sinscription en 1 clic</span>{" "}
              &middot; <span>Aucun partage</span>
            </p>

            {status === "success" && (
              <p className={s.helper} role="status">
                Merci ! V&eacute;rifiez votre bo&icirc;te mail.
              </p>
            )}
            {status === "error" && (
              <p className={s.helper} role="alert" style={{ color: "#D64C90" }}>
                Oups, une erreur est survenue. R&eacute;essayez.
              </p>
            )}

            <p className={s.legal}>
              En vous inscrivant, vous acceptez notre{" "}
              <a href="/cgu">politique de confidentialit&eacute;</a>.
            </p>
          </form>
        </div>
      </div>
    </aside>
  );
}
