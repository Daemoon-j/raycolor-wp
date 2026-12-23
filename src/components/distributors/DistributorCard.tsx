import {
  Clock,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Store,
  UserRound,
} from "lucide-react";

import type { Distributor } from "@/src/types/distributor";

import {
  getDistributorFullAddress,
} from "@/src/lib/distributors";

interface DistributorCardProps {
  distributor: Distributor;
}

export default function DistributorCard({
  distributor,
}: DistributorCardProps) {
  const fullAddress = getDistributorFullAddress(distributor);
  const primaryPhone = distributor.phones[0];

  const whatsappNumber = distributor.whatsapp?.replace(
    /\D/g,
    ""
  );

  const hasActions = Boolean(
    primaryPhone ||
    distributor.googleMapsUrl ||
    whatsappNumber
  );

  return (
    <article className="flex h-full min-w-0 flex-col rounded-2xl border border-foreground/10 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">

      {/* State label */}
      <div className="mb-3 flex">
        <span className="inline-flex items-center gap-2 rounded-full bg-brand-cream px-3 py-1.5 text-xs font-semibold text-brand-brown">
          <span
            aria-hidden="true"
            className="size-1.5 shrink-0 rounded-full bg-brand-red"
          />

          {distributor.address.state}
        </span>
      </div>

      {/* Distributor heading */}
      <div className="flex items-center gap-3">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-cream">
          <Store
            aria-hidden="true"
            className="size-6 text-brand-red"
          />
        </div>

        <div className="min-w-0">
          <h3 className="wrap-break-word font-heading text-lg font-extrabold text-foreground">
            {distributor.name}
          </h3>

          <p className="mt-1 text-sm text-muted">
            {distributor.address.city}
          </p>
        </div>
      </div>

      {/* Distributor information */}
      <div className="mt-4 space-y-3 border-t border-foreground/10 pt-4">

        {/* Contact person */}
        {distributor.contactName && (
          <div className="flex items-start gap-3">
            <UserRound
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-brand-red"
            />

            <p className="text-sm leading-relaxed text-body-text">
              {distributor.contactName}
            </p>
          </div>
        )}

        {/* Address */}
        {fullAddress && (
          <div className="flex items-start gap-3">
            <MapPin
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-brand-red"
            />

            <address className="text-sm leading-relaxed text-body-text not-italic">
              {fullAddress}
            </address>
          </div>
        )}

        {/* Phone numbers */}
        {distributor.phones.length > 0 && (
          <div className="flex items-start gap-3">
            <Phone
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-brand-red"
            />

            <div className="flex min-w-0 flex-col gap-1">
              {distributor.phones.map((phone) => (
                <a
                  key={phone.number}
                  href={`tel:${phone.number}`}
                  className="text-sm font-medium text-body-text transition-colors hover:text-brand-red-dark hover:underline"
                >
                  {phone.label}
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Email */}
        {distributor.email && (
          <div className="flex items-start gap-3">
            <Mail
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-brand-red"
            />

            <a
              href={`mailto:${distributor.email}`}
              className="min-w-0 wrap-break-word text-sm text-body-text transition-colors hover:text-brand-red-dark hover:underline"
            >
              {distributor.email}
            </a>
          </div>
        )}

        {/* Website */}
        {distributor.website && (
          <div className="flex items-start gap-3">
            <Globe
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-brand-red"
            />

            <a
              href={distributor.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-body-text transition-colors hover:text-brand-red-dark hover:underline"
            >
              Visitar sitio web

              <ExternalLink
                aria-hidden="true"
                className="size-3"
              />
            </a>
          </div>
        )}

        {/* Business hours */}
        {distributor.schedules.length > 0 && (
          <div className="flex items-start gap-3">
            <Clock
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-brand-red"
            />

            <ul className="space-y-1 text-sm text-body-text">
              {distributor.schedules.map((schedule) => (
                <li
                  key={`${schedule.days}-${schedule.opensAt}-${schedule.closesAt}`}
                >
                  {schedule.days}: {schedule.opensAt}
                  {" – "}
                  {schedule.closesAt}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Contact actions */}
      {hasActions && (
        <div className="mt-auto pt-5">
          <div className="flex flex-wrap gap-2 border-t border-foreground/10 pt-4">

            {/* Call */}
            {primaryPhone && (
              <a
                href={`tel:${primaryPhone.number}`}
                aria-label={`Llamar a ${distributor.name}`}
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-brand-orange px-3 py-2 font-heading text-sm font-bold text-brand-brown transition-colors hover:bg-brand-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-brown"
              >
                <Phone
                  aria-hidden="true"
                  className="size-4 shrink-0"
                />

                Llamar
              </a>
            )}

            {/* Google Maps */}
            {distributor.googleMapsUrl && (
              <a
                href={distributor.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Cómo llegar a ${distributor.name}`}
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-brand-red/25 px-3 py-2 font-heading text-sm font-bold text-brand-red-dark transition-colors hover:bg-brand-red/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
              >
                <Navigation
                  aria-hidden="true"
                  className="size-4 shrink-0"
                />

                Cómo llegar
              </a>
            )}

            {/* WhatsApp */}
            {whatsappNumber && (
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Contactar a ${distributor.name} por WhatsApp`}
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-whatsapp/25 bg-whatsapp-light px-3 py-2 font-heading text-sm font-bold text-whatsapp-dark transition-colors hover:bg-whatsapp/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp"
              >
                <MessageCircle
                  aria-hidden="true"
                  className="size-4 shrink-0"
                />

                WhatsApp
              </a>
            )}
          </div>
        </div>
      )}
    </article>
  );
}