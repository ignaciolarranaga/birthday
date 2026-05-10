"use strict";

const eventConfig = {
  quinceaneraName: "Julieta Guillenea",
  birthdayDate: "2011-09-01",
  fifteenthBirthdayDate: "2026-09-01",
  partyDate: "2026-09-12",
  // Cambiar esta hora cuando se confirme la hora real del evento.
  partyDateTime: "2026-09-12T21:00:00-03:00",
  venueName: "Le Soleil",
  venueAddress: "18 de Julio 918, Montevideo, Uruguay",
  venueInstagram: "https://www.instagram.com/lesoleil_mvdeo/",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=18%20de%20Julio%20918%2C%20Montevideo%2C%20Uruguay",
  rsvpFormUrl: "https://docs.google.com/forms/d/e/TU_FORM_ID/viewform",
  whatsappNumber: "598XXXXXXXX",
  contactEmail: "familia@example.com",
  hashtag: "#Juli15"
};

// Fecha base original: const eventDate = new Date("2026-09-12T21:00:00-03:00");
const eventDate = new Date(eventConfig.partyDateTime);

const $ = (selector, context = document) => context.querySelector(selector);
const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

function pad(value) {
  return String(value).padStart(2, "0");
}

function updateCountdown() {
  const countdown = $("[data-countdown]");
  if (!countdown) return;

  const completeMessage = $("[data-countdown-complete]");
  const now = new Date();
  const distance = eventDate.getTime() - now.getTime();

  if (distance <= 0) {
    countdown.hidden = true;
    if (completeMessage) completeMessage.hidden = false;
    return;
  }

  const totalSeconds = Math.floor(distance / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  $("[data-days]").textContent = days;
  $("[data-hours]").textContent = pad(hours);
  $("[data-minutes]").textContent = pad(minutes);
  $("[data-seconds]").textContent = pad(seconds);
}

function buildWhatsAppUrl(message) {
  return `https://wa.me/${eventConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function buildMailto(subject, body = "") {
  const query = new URLSearchParams({ subject, body });
  return `mailto:${eventConfig.contactEmail}?${query.toString()}`;
}

function formatCalendarDate(date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function buildGoogleCalendarUrl() {
  const start = new Date(eventConfig.partyDateTime);
  const end = new Date(start.getTime() + 5 * 60 * 60 * 1000);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: "15 de Julieta Guillenea",
    dates: `${formatCalendarDate(start)}/${formatCalendarDate(end)}`,
    details: "Celebramos los 15 de Julieta Guillenea.",
    location: `${eventConfig.venueName}, ${eventConfig.venueAddress}`
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function buildIcsDataUrl() {
  const start = new Date(eventConfig.partyDateTime);
  const end = new Date(start.getTime() + 5 * 60 * 60 * 1000);
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Julieta Guillenea//Mis 15//ES",
    "BEGIN:VEVENT",
    `UID:julieta-guillenea-15-${eventConfig.partyDate}@github-pages`,
    `DTSTAMP:${formatCalendarDate(new Date())}`,
    `DTSTART:${formatCalendarDate(start)}`,
    `DTEND:${formatCalendarDate(end)}`,
    "SUMMARY:15 de Julieta Guillenea",
    `LOCATION:${eventConfig.venueName}, ${eventConfig.venueAddress}`,
    "DESCRIPTION:Celebramos los 15 de Julieta Guillenea.",
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  return `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
}

function hydrateEditableLinks() {
  $$("[data-venue-instagram]").forEach((link) => {
    link.href = eventConfig.venueInstagram;
  });

  $$("[data-map-link]").forEach((link) => {
    link.href = eventConfig.googleMapsUrl;
  });

  $$("[data-rsvp-form]").forEach((link) => {
    link.href = eventConfig.rsvpFormUrl;
  });

  $$("[data-whatsapp-rsvp]").forEach((link) => {
    link.href = buildWhatsAppUrl("Hola, quiero confirmar mi asistencia a los 15 de Julieta.");
  });

  $$("[data-whatsapp-contact]").forEach((link) => {
    link.href = buildWhatsAppUrl("Hola, tengo una consulta sobre los 15 de Julieta.");
  });

  $$("[data-email-rsvp]").forEach((link) => {
    link.href = buildMailto("Confirmación asistencia Julieta", "Hola, quiero confirmar mi asistencia a los 15 de Julieta.");
  });

  $$("[data-email-contact]").forEach((link) => {
    link.href = buildMailto("Consulta sobre los 15 de Julieta");
  });

  const googleCalendar = $("[data-calendar-google]");
  if (googleCalendar) googleCalendar.href = buildGoogleCalendarUrl();

  const icsCalendar = $("[data-calendar-ics]");
  if (icsCalendar) icsCalendar.href = buildIcsDataUrl();

  const hashtagLink = $("[data-instagram-hashtag]");
  if (hashtagLink) {
    const tag = eventConfig.hashtag.replace("#", "").toLowerCase();
    hashtagLink.href = `https://www.instagram.com/explore/tags/${encodeURIComponent(tag)}/`;
  }
}

function setupMobileNavigation() {
  const toggle = $(".nav-toggle");
  const nav = $("#site-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("is-open", !isOpen);
  });

  $$("#site-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    });
  });
}

function setupSmoothScroll() {
  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const target = $(targetId);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.pushState(null, "", targetId);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  hydrateEditableLinks();
  setupMobileNavigation();
  setupSmoothScroll();
  updateCountdown();
  setInterval(updateCountdown, 1000);
});
