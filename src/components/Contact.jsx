import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
} from "lucide-react";

import { categories } from "../data/services";
import {
  WEB3FORMS_ACCESS_KEY,
  emailLink,
  telegramLink,
  whatsappLink,
} from "../config/contact";

const NOT_SURE = "Not sure yet";

const budgets = [
  "Below RM 2,000",
  "RM 2,000 – RM 5,000",
  "RM 5,000 – RM 10,000",
  "Above RM 10,000",
  "Not sure yet",
];

const timelines = [
  "As soon as possible",
  "Within 1 month",
  "1 – 3 months",
  "Flexible",
];

const contactMethods = ["WhatsApp", "Telegram", "Email"];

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

const quickContacts = [
  {
    name: "WhatsApp",
    note: "Usually the fastest reply",
    href: whatsappLink(
      "Hi Nasrul, I'm interested in a project but not sure which service fits. Can we chat?"
    ),
    logo: "https://cdn.simpleicons.org/whatsapp/25D366",
  },
  {
    name: "Telegram",
    note: "Message us directly",
    href: telegramLink(),
    logo: "https://cdn.simpleicons.org/telegram/26A5E4",
  },
  {
    name: "Email",
    note: "For detailed enquiries",
    href: emailLink("Project enquiry"),
    icon: Mail,
  },
];

function Contact({ requestedService }) {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // When a service card's button is clicked, pre-select it.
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
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Something went wrong."
        );
      }

      setStatus("success");
      setForm(emptyForm);
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error.message || "Something went wrong."
      );
    }
  };

  return (
    <section
      className="contact-section section-container"
      id="contact"
    >
      <div className="section-heading">
        <span className="section-eyebrow">
          05 / START A PROJECT
        </span>

        <div className="section-heading-content">
          <h2>
            Tell us what you need.
            <span> We'll take it from there.</span>
          </h2>

          <p>
            Share a few details about your project and we'll
            get back to you within 1 business day with next
            steps and a recommendation.
          </p>
        </div>
      </div>

      <div className="contact-layout">
        {/* Enquiry form */}
        <div className="contact-form-card">
          {status === "success" ? (
            <div className="contact-success" role="status">
              <CheckCircle2 size={36} strokeWidth={1.5} />

              <h3>Thanks, your enquiry is in.</h3>

              <p>
                We'll review your project and reach out within
                1 business day via your preferred contact
                method.
              </p>

              <button
                type="button"
                className="button-secondary"
                onClick={() => setStatus("idle")}
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >
              <fieldset className="form-group">
                <legend>About you</legend>

                <div className="form-row">
                  <label className="form-field">
                    <span>Full name *</span>
                    <input
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={updateField}
                    />
                  </label>

                  <label className="form-field">
                    <span>Email *</span>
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
                  <label className="form-field">
                    <span>WhatsApp / phone *</span>
                    <input
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="e.g. 012-345 6789"
                      required
                      value={form.phone}
                      onChange={updateField}
                    />
                  </label>

                  <label className="form-field">
                    <span>Company (optional)</span>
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
                <legend>Your project</legend>

                <label className="form-field">
                  <span>Service *</span>
                  <select
                    name="service"
                    required
                    value={form.service}
                    onChange={updateField}
                  >
                    <option value="" disabled>
                      Select a service
                    </option>

                    {categories.map((category) => (
                      <optgroup
                        label={category.label}
                        key={category.id}
                      >
                        {category.services.map((service) => (
                          <option
                            value={service.title}
                            key={service.title}
                          >
                            {service.title}
                          </option>
                        ))}
                      </optgroup>
                    ))}

                    <option value={NOT_SURE}>
                      {NOT_SURE}
                    </option>
                  </select>
                </label>

                <div className="form-row">
                  <label className="form-field">
                    <span>Budget *</span>
                    <select
                      name="budget"
                      required
                      value={form.budget}
                      onChange={updateField}
                    >
                      <option value="" disabled>
                        Select a range
                      </option>
                      {budgets.map((budget) => (
                        <option value={budget} key={budget}>
                          {budget}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="form-field">
                    <span>Timeline *</span>
                    <select
                      name="timeline"
                      required
                      value={form.timeline}
                      onChange={updateField}
                    >
                      <option value="" disabled>
                        Select a timeline
                      </option>
                      {timelines.map((timeline) => (
                        <option value={timeline} key={timeline}>
                          {timeline}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="form-field">
                  <span>Project details *</span>
                  <textarea
                    name="details"
                    rows={5}
                    required
                    placeholder="What are you looking to build, who is it for and what should it achieve?"
                    value={form.details}
                    onChange={updateField}
                  />
                </label>

                <label className="form-field">
                  <span>Existing website or links (optional)</span>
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
                <legend>Preferred contact method</legend>

                <div className="form-chips">
                  {contactMethods.map((method) => (
                    <label className="form-chip" key={method}>
                      <input
                        type="radio"
                        name="preferredContact"
                        value={method}
                        checked={
                          form.preferredContact === method
                        }
                        onChange={updateField}
                      />
                      <span>{method}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {/* Honeypot field for spam bots */}
              <input
                type="checkbox"
                name="botcheck"
                className="form-honeypot"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              {status === "error" && (
                <p className="form-error" role="alert">
                  {errorMessage} Please try again, or reach us
                  on WhatsApp instead.
                </p>
              )}

              <button
                type="submit"
                className="button-primary contact-submit"
                disabled={status === "submitting"}
              >
                {status === "submitting" ? (
                  <>
                    Sending
                    <Loader2
                      size={16}
                      className="spin"
                    />
                  </>
                ) : (
                  <>
                    Send enquiry
                    <ArrowUpRight size={16} />
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Direct contact options */}
        <aside className="contact-aside">
          <span className="service-label">
            NOT SURE WHERE TO START?
          </span>

          <h3>Just talk to us.</h3>

          <p>
            If you're still figuring out what you need, send
            us a message. We'll help you work out the right
            solution, no commitment required.
          </p>

          <div className="contact-quick-list">
            {quickContacts.map((contact) => {
              const Icon = contact.icon;

              return (
                <a
                  className="contact-quick-item"
                  href={contact.href}
                  target={
                    contact.icon ? undefined : "_blank"
                  }
                  rel="noopener noreferrer"
                  key={contact.name}
                >
                  <span className="contact-quick-icon">
                    {Icon ? (
                      <Icon size={18} strokeWidth={1.6} />
                    ) : (
                      <img src={contact.logo} alt="" />
                    )}
                  </span>

                  <span className="contact-quick-text">
                    <strong>{contact.name}</strong>
                    <span>{contact.note}</span>
                  </span>

                  <ArrowUpRight size={16} />
                </a>
              );
            })}
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Contact;
