"use client";

import React, { FormEvent, useState } from "react";
import { serviceData } from "@/data/portfolioData";
import { Icon, Button } from "./CommonUI";

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <label className="field">
      <span>
        {label}
        {required && <em>*</em>}
      </span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
      />
    </label>
  );
}

export function Contact() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const values = new FormData(form);
    const message = [
      "NEW WEBSITE INQUIRY — CP INTERIOR",
      "",
      "Customer Details",
      "Name: " + (values.get("name") || "-"),
      "Company: " + (values.get("company") || "-"),
      "Phone / WhatsApp: " + (values.get("phone") || "-"),
      "Email: " + (values.get("email") || "-"),
      "",
      "Project Details",
      "Service Required: " + (values.get("service") || "-"),
      "Project Location: " + (values.get("location") || "-"),
      "Description: " + (values.get("details") || "-"),
      "",
      "Submitted through CP INTERIOR Website",
    ].join("\n");

    // Reuse the WhatsApp number already configured for the floating contact button.
    const whatsappUrl = "https://wa.me/923214312996?text=" + encodeURIComponent(message);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-info">
        <div>
          <h2>Have a Project in Mind?</h2>
          <p>
            Tell us what you are planning. We would be happy to discuss your requirements and explore the right solution.
          </p>
          <div className="contact-list">
            <span>
              <Icon name="phone" />
              <a href="tel:+923214312996">0321-4312996</a>
              <a href="tel:+923134312999">0313-4312999</a>
            </span>
            <span>
              <Icon name="mail" />
              <a href="mailto:cp.interior786@gmail.com">
                cp.interior786@gmail.com
              </a>
            </span>
            <span>
              <Icon name="pin" />
              <address>
                Gulshan Haider Scheme KHS No. 160,
                <br />
                Phase No. 1, Harbanspura, Lahore, Pakistan.
              </address>
            </span>
          </div>
        </div>
      </div>
      <form className="quote-form" onSubmit={handleSubmit}>
        <>
            <div className="form-grid">
              <Field
                label="Full Name"
                name="name"
                placeholder="Your full name"
                required
              />
              <Field
                label="Company Name"
                name="company"
                placeholder="Your company"
              />
              <Field
                label="Email Address"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
              />
              <Field
                label="Phone / WhatsApp"
                name="phone"
                type="tel"
                placeholder="Your number"
                required
              />
              <label className="field">
                <span>
                  Service Required<em>*</em>
                </span>
                <select name="service" required defaultValue="">
                  <option value="" disabled>
                    Select service
                  </option>
                  {serviceData.map(({ title }) => (
                    <option key={title} value={title}>
                      {title}
                    </option>
                  ))}
                </select>
              </label>
              <Field
                label="Project Location"
                name="location"
                placeholder="City or location"
              />
              <label className="field field--wide">
                <span>
                  Project Details<em>*</em>
                </span>
                <textarea
                  name="details"
                  placeholder="Tell us about your project..."
                  required
                />
              </label>
            </div>
            <Button type="submit" className="submit-button">
              Send Inquiry <Icon name="arrow" size={16} />
            </Button>
          </>
      </form>
      <div className="contact-photo" />
    </section>
  );
}
