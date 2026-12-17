"use client";

import { FormEvent, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Icon } from "./Icon";

export function ContactClient() {
  const searchParams = useSearchParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("Request a Quote");
  const [branch, setBranch] = useState("Both");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [emailError, setEmailError] = useState(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  useEffect(() => {
    const p = searchParams?.get("product");
    const s = searchParams?.get("subject");
    if (s) setSubject(s);
    if (p) {
      setMessage((prev) => prev || `I would like to request a quote for ${p}.`);
    }
  }, [searchParams]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const badEmail = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    setEmailError(badEmail);
    if (badEmail) {
      setStatus(null);
      return;
    }
    if (!name.trim()) {
      setStatus({ ok: false, msg: "Please enter your name." });
      return;
    }

    setSending(true);
    setStatus(null);
    try {
      const res = await fetch("/api/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: trimmedEmail,
          phone: phone.trim(),
          subject,
          branch,
          message: message.trim(),
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus({ ok: false, msg: data.message || "Could not send your message. Please try again." });
      } else {
        setStatus({ ok: true, msg: data.message });
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
      }
    } catch {
      setStatus({
        ok: false,
        msg: "Could not reach the server. Please call +263-242-667314 or WhatsApp +263 78 383 6348.",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <section className="ctc">
        <div className="ctc__l rv">
          <h1 className="d-lg">Let&apos;s get in touch</h1>
          <p className="b-lg mut" style={{ maxWidth: "40ch" }}>
            Great! We&apos;re excited to hear from you and let&apos;s start something special
            together, call us for any inquiry.
          </p>
          <div>
            <div className="branch">
              <Icon name="map-pin" size={22} />
              <div>
                <h2 className="h-sm">Harare</h2>
                <p className="b-sm mut">
                  451 Sandton industrial area, Mt Hampden
                  <br />
                  +263-242-667314 / 458 · +263 715 273 416
                  <br />
                  <a href="mailto:saleshre@powerseven.co.zw">saleshre@powerseven.co.zw</a>
                </p>
              </div>
            </div>
            <div className="branch">
              <Icon name="map-pin" size={22} />
              <div>
                <h2 className="h-sm">Bulawayo</h2>
                <p className="b-sm mut">
                  7 Swansea street, Belmont
                  <br />
                  +263 2922 64004/5 · +263 714 819 771
                  <br />
                  <a href="mailto:salesbyo@powerseven.co.zw">salesbyo@powerseven.co.zw</a>
                </p>
              </div>
            </div>
            <div className="branch" style={{ borderBottom: "1px solid var(--line)" }}>
              <Icon name="clock" size={22} />
              <div>
                <h2 className="h-sm">Hours</h2>
                <p className="b-sm mut">
                  Mon–Fri 07:30–16:00
                  <br />
                  WhatsApp{" "}
                  <a href="https://wa.me/263783836348" target="_blank" rel="noopener noreferrer">
                    +263 78 383 6348
                  </a>
                  , available 24/7
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="ctc__r">
          <form className="cform rv" onSubmit={onSubmit} noValidate>
            <p className="h-md cform__wide">Request a quote</p>

            {/* Honeypot field */}
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              style={{ position: "absolute", left: "-9999px", width: 1, height: 1 }}
              aria-hidden="true"
            />

            <label className="ps-field">
              <span className="ps-field__label">Name</span>
              <input
                className="ps-field__control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                required
              />
            </label>

            <label className={`ps-field${emailError ? " ps-field--error" : ""}`}>
              <span className="ps-field__label">Email</span>
              <input
                className="ps-field__control"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError(false);
                }}
                placeholder="you@example.com"
                aria-invalid={emailError}
                required
              />
              {emailError && (
                <span className="ps-field__error">
                  <Icon name="alert-circle" size={14} />
                  Enter a full email address, like name@company.co.zw
                </span>
              )}
            </label>

            <label className="ps-field">
              <span className="ps-field__label">Phone</span>
              <input
                className="ps-field__control"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+263 7XX XXX XXX"
              />
            </label>

            <label className="ps-field">
              <span className="ps-field__label">Subject</span>
              <span className="ps-select">
                <select
                  className="ps-field__control"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                >
                  <option>Request a Quote</option>
                  <option>Product Inquiry</option>
                  <option>Custom Order</option>
                  <option>Support</option>
                  <option>Other</option>
                </select>
                <Icon name="chevron-down" size={16} />
              </span>
            </label>

            <label className="ps-field cform__wide">
              <span className="ps-field__label">Nearest branch</span>
              <span className="ps-select">
                <select
                  className="ps-field__control"
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                >
                  <option value="Both">Harare &amp; Bulawayo (either)</option>
                  <option value="Harare">Harare — Mt Hampden</option>
                  <option value="Bulawayo">Bulawayo — Belmont</option>
                </select>
                <Icon name="chevron-down" size={16} />
              </span>
            </label>

            <label className="ps-field cform__wide">
              <span className="ps-field__label">Tell us what you need</span>
              <textarea
                className="ps-field__control"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your project or inquiry..."
              />
              <span className="ps-field__help">
                Truck size, cover type, branding or quantity all help us quote faster.
              </span>
            </label>

            <div className="cform__wide row">
              <button type="submit" className="ps-btn ps-btn--accent" disabled={sending}>
                <Icon name="send" size={16} />
                {sending ? "Sending..." : "Send to us"}
              </button>
              {status && (
                <p
                  className="form-msg"
                  role="status"
                  style={{ color: status.ok ? "var(--army-green-200)" : "#fca5a5" }}
                >
                  {status.msg}
                </p>
              )}
            </div>
          </form>
        </div>
      </section>

      <section className="sec--s">
        <div className="wrap">
          <div className="maps">
            <div className="map rv" style={{ padding: 0, overflow: "hidden", minHeight: 320 }}>
              <iframe
                title="Power Seven Harare Office — 451 Sandton industrial area, Mt Hampden"
                src="https://www.google.com/maps?q=451+Sandton+industrial+area+Mt+Hampden+Harare+Zimbabwe&output=embed"
                width="100%"
                height="320"
                style={{ border: 0, display: "block" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="map rv" style={{ padding: 0, overflow: "hidden", minHeight: 320 }}>
              <iframe
                title="Power Seven Bulawayo Office — 7 Swansea street, Belmont"
                src="https://www.google.com/maps?q=7+Swansea+street+Belmont+Bulawayo+Zimbabwe&output=embed"
                width="100%"
                height="320"
                style={{ border: 0, display: "block" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
