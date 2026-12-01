import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
} from "lucide-react";

import { categories } from "../data/services";
import { useLang } from "../i18n/LanguageContext";
import {
  WEB3FORMS_ACCESS_KEY,
  emailLink,
  telegramLink,
  whatsappLink,
} from "../config/contact";

// Option values stay in English so every enquiry email reads the
// same, whichever language the visitor used.
const NOT_SURE = { en: "Not sure yet", ms: "Belum pasti" };

const budgets = [
  { en: "Below RM 2,000", ms: "Bawah RM 2,000" },
  { en: "RM 2,000 – RM 5,000", ms: "RM 2,000 – RM 5,000" },
  { en: "RM 5,000 – RM 10,000", ms: "RM 5,000 – RM 10,000" },
  { en: "Above RM 10,000", ms: "Melebihi RM 10,000" },
  NOT_SURE,
];

const timelines = [
  { en: "As soon as possible", ms: "Secepat mungkin" },
  { en: "Within 1 month", ms: "Dalam 1 bulan" },
  { en: "1 – 3 months", ms: "1 – 3 bulan" },
  { en: "Flexible", ms: "Fleksibel" },
];

const contactMethods = [
  { en: "WhatsApp", ms: "WhatsApp" },
  { en: "Telegram", ms: "Telegram" },
  { en: "Email", ms: "E-mel" },
];

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  budget: "",
  timeline: "",
  details: "",
  links: "",
  preferredContact: "WhatsApp",
};

function Contact({ requestedService }) {
  const { lang, t } = useLang();
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // When a service's button is clicked, pre-select it.
  const [lastRequest, setLastRequest] = useState(requestedService);
  if (requestedService !== lastRequest) {
    setLastRequest(requestedService);
    if (requestedService) {
      setForm((current) => ({
        ...current,
        service: requestedService.title,
      }));
    }
  }

  const quickContacts = [
    {
      name: "WhatsApp",
      note: t({
        en: "Usually the fastest reply",
        ms: "Biasanya balasan paling pantas",
      }),
      href: whatsappLink(
        t({
          en: "Hi Nasrul, I'm interested in a project but not sure which service fits. Can we chat?",
          ms: "Hai Nasrul, saya berminat dengan satu projek tetapi belum pasti perkhidmatan mana yang sesuai. Boleh kita berbual?",
        })
      ),
      logo: "https://cdn.simpleicons.org/whatsapp/25D366",
      external: true,
    },
    {
      name: "Telegram",
      note: t({ en: "Message us directly", ms: "Mesej terus kepada kami" }),
      href: telegramLink(),
      logo: "https://cdn.simpleicons.org/telegram/26A5E4",
      external: true,
    },
    {
      name: t({ en: "Email", ms: "E-mel" }),
      note: t({
        en: "For detailed enquiries",
        ms: "Untuk pertanyaan terperinci",
      }),
      href: emailLink(
        t({ en: "Project enquiry", ms: "Pertanyaan projek" })
      ),
      icon: Mail,
    },
  ];

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Honeypot: bots fill hidden fields, people don't.
    if (event.target.botcheck.checked) return;

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            subject: `New project enquiry: ${form.service} — ${form.name}`,
            from_name: "Portfolio Website",
            replyto: form.email,
            Name: form.name,
            Email: form.email,
            "WhatsApp / Phone": form.phone,
            Company: form.company || "-",
            Service: form.service,
            Budget: form.budget,
            Timeline: form.timeline,
            "Project details": form.details,
            "Existing website / links": form.links || "-",
            "Preferred contact": form.preferredContact,
            "Site language": lang === "ms" ? "Bahasa Melayu" : "English",
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "");
      }

      setStatus("success");
      setForm(emptyForm);
    } catch (error) {
      setStatus("error");
      setErrorMessage(error.message);
    }
  };

  return (
    <section className="band" id="contact">
      <div className="frame">
        <header className="section-head">
          <h2>
            {t({
              en: "Tell us what you need",
              ms: "Beritahu kami apa yang anda perlukan",
            })}
          </h2>

          <p>
            {t({
              en: "Share a few details about your project. We'll reply within 1 business day with next steps and a recommendation.",
              ms: "Kongsi sedikit butiran tentang projek anda. Kami akan membalas dalam 1 hari bekerja dengan langkah seterusnya dan cadangan.",
            })}
          </p>
        </header>
      </div>

      <div className="frame contact">
        {/* Enquiry form */}
        <div className="contact-form-wrap">
          {status === "success" ? (
            <div className="form-success" role="status">
              <CheckCircle2 size={32} strokeWidth={1.5} />

              <h3>
                {t({
                  en: "Enquiry sent",
                  ms: "Pertanyaan dihantar",
                })}
              </h3>

              <p>
                {t({
                  en: "Thanks. We'll review your project and get back to you within 1 business day through your preferred contact method.",
                  ms: "Terima kasih. Kami akan meneliti projek anda dan menghubungi anda dalam 1 hari bekerja melalui kaedah pilihan anda.",
                })}
              </p>

              <button
                type="button"
                className="button button-ghost"
                onClick={() => setStatus("idle")}
              >
                {t({
                  en: "Send another enquiry",
                  ms: "Hantar pertanyaan lain",
                })}
              </button>
            </div>
          ) : (
            <form className="form" onSubmit={handleSubmit}>
              <fieldset className="form-group">
                <legend>{t({ en: "About you", ms: "Tentang anda" })}</legend>

                <div className="form-row">
                  <label className="field">
                    <span>{t({ en: "Full name", ms: "Nama penuh" })}</span>
                    <input
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={updateField}
                    />
                  </label>

                  <label className="field">
                    <span>{t({ en: "Email", ms: "E-mel" })}</span>
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={form.email}
                      onChange={updateField}
                    />
                  </label>
                </div>

                <div className="form-row">
                  <label className="field">
                    <span>
                      {t({
                        en: "WhatsApp or phone",
                        ms: "WhatsApp atau telefon",
                      })}
                    </span>
                    <input
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="012-345 6789"
                      required
                      value={form.phone}
                      onChange={updateField}
                    />
                  </label>

                  <label className="field">
                    <span>
                      {t({ en: "Company", ms: "Syarikat" })}
                      <em>{t({ en: "Optional", ms: "Pilihan" })}</em>
                    </span>
                    <input
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={form.company}
                      onChange={updateField}
                    />
                  </label>
                </div>
              </fieldset>

              <fieldset className="form-group">
                <legend>
                  {t({ en: "Your project", ms: "Projek anda" })}
                </legend>

                <label className="field">
                  <span>{t({ en: "Service", ms: "Perkhidmatan" })}</span>
                  <select
                    name="service"
                    required
                    value={form.service}
                    onChange={updateField}
                  >
                    <option value="" disabled>
                      {t({
                        en: "Choose a service",
                        ms: "Pilih perkhidmatan",
                      })}
                    </option>

                    {categories.map((category) => (
                      <optgroup
                        label={t(category.tab)}
                        key={category.id}
                      >
                        {category.services.map((service) => (
                          <option
                            value={service.title.en}
                            key={service.title.en}
                          >
                            {t(service.title)}
                          </option>
                        ))}
                      </optgroup>
                    ))}

                    <option value={NOT_SURE.en}>{t(NOT_SURE)}</option>
                  </select>
                </label>

                <div className="form-row">
                  <label className="field">
                    <span>{t({ en: "Budget", ms: "Bajet" })}</span>
                    <select
                      name="budget"
                      required
                      value={form.budget}
                      onChange={updateField}
                    >
                      <option value="" disabled>
                        {t({ en: "Choose a range", ms: "Pilih julat" })}
                      </option>
                      {budgets.map((budget) => (
                        <option value={budget.en} key={budget.en}>
                          {t(budget)}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="field">
                    <span>{t({ en: "Timeline", ms: "Tempoh masa" })}</span>
                    <select
                      name="timeline"
                      required
                      value={form.timeline}
                      onChange={updateField}
                    >
                      <option value="" disabled>
                        {t({
                          en: "Choose a timeline",
                          ms: "Pilih tempoh",
                        })}
                      </option>
                      {timelines.map((timeline) => (
                        <option value={timeline.en} key={timeline.en}>
                          {t(timeline)}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="field">
                  <span>
                    {t({
                      en: "Project details",
                      ms: "Butiran projek",
                    })}
                  </span>
                  <textarea
                    name="details"
                    rows={5}
                    required
                    placeholder={t({
                      en: "What do you want to build, who is it for and what should it achieve?",
                      ms: "Apa yang anda mahu bina, untuk siapa, dan apa yang perlu dicapai?",
                    })}
                    value={form.details}
                    onChange={updateField}
                  />
                </label>

                <label className="field">
                  <span>
                    {t({
                      en: "Existing website or links",
                      ms: "Laman web sedia ada atau pautan",
                    })}
                    <em>{t({ en: "Optional", ms: "Pilihan" })}</em>
                  </span>
                  <input
                    name="links"
                    type="text"
                    placeholder="https://"
                    value={form.links}
                    onChange={updateField}
                  />
                </label>
              </fieldset>

              <fieldset className="form-group">
                <legend>
                  {t({
                    en: "How should we contact you?",
                    ms: "Bagaimana kami patut menghubungi anda?",
                  })}
                </legend>

                <div className="chips">
                  {contactMethods.map((method) => (
                    <label className="chip" key={method.en}>
                      <input
                        type="radio"
                        name="preferredContact"
                        value={method.en}
                        checked={form.preferredContact === method.en}
                        onChange={updateField}
                      />
                      <span>{t(method)}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {/* Honeypot field for spam bots */}
              <input
                type="checkbox"
                name="botcheck"
                className="honeypot"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              {status === "error" && (
                <p className="form-error" role="alert">
                  {t({
                    en: "Your enquiry couldn't be sent.",
                    ms: "Pertanyaan anda tidak dapat dihantar.",
                  })}{" "}
                  {errorMessage && `(${errorMessage}) `}
                  {t({
                    en: "Check your connection and try again, or message us on WhatsApp.",
                    ms: "Semak sambungan anda dan cuba lagi, atau mesej kami di WhatsApp.",
                  })}
                </p>
              )}

              <button
                type="submit"
                className="button button-primary form-submit"
                disabled={status === "submitting"}
              >
                {status === "submitting" ? (
                  <>
                    {t({ en: "Sending", ms: "Menghantar" })}
                    <Loader2 size={16} className="spin" />
                  </>
                ) : (
                  <>
                    {t({ en: "Send enquiry", ms: "Hantar pertanyaan" })}
                    <span className="button-icon" aria-hidden="true">
                      <ArrowRight size={15} strokeWidth={2} />
                    </span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Direct contact options */}
        <aside className="contact-direct">
          <h3>
            {t({
              en: "Not sure where to start?",
              ms: "Belum pasti dari mana nak mula?",
            })}
          </h3>

          <p>
            {t({
              en: "Send a message and we'll help you work out the right solution. No commitment needed.",
              ms: "Hantar mesej dan kami akan bantu anda mencari penyelesaian yang sesuai. Tiada sebarang komitmen.",
            })}
          </p>

          <ul className="direct-list">
            {quickContacts.map((contact) => {
              const Icon = contact.icon;

              return (
                <li key={contact.href}>
                  <a
                    className="direct-link"
                    href={contact.href}
                    target={contact.external ? "_blank" : undefined}
                    rel={
                      contact.external ? "noopener noreferrer" : undefined
                    }
                  >
                    <span className="direct-icon">
                      {Icon ? (
                        <Icon size={18} strokeWidth={1.7} />
                      ) : (
                        <img src={contact.logo} alt="" />
                      )}
                    </span>

                    <span className="direct-text">
                      <strong>{contact.name}</strong>
                      <span>{contact.note}</span>
                    </span>

                    <ArrowUpRight size={16} />
                  </a>
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </section>
  );
}

export default Contact;
