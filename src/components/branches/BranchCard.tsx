
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  Navigation,
  ExternalLink,
  MessageCircle,
} from "lucide-react";

import type { Branch } from "@/src/types/branch";

import { getBranchFullAddress } from "@/src/lib/branches";

import BranchImage from "@/src/components/branches/BranchImage";

interface BranchCardProps {
  branch: Branch;
  hasImage: boolean;
}

export default function BranchCard({
  branch,
  hasImage,
}: BranchCardProps) {
  const fullAddress = getBranchFullAddress(branch);

  const primaryPhone = branch.phones[0];

  const whatsappNumber =
    branch.whatsapp?.replace(/\D/g, "");

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-foreground/10 bg-white shadow-sm transition-shadow hover:shadow-lg">

      {/* Branch image */}
      <div className="relative">

        <BranchImage
          branchId={branch.id}
          branchName={branch.name}
          hasImage={hasImage}
        />

        {/* State label */}
        <div className="absolute top-3 left-3 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-semibold text-foreground shadow-sm">

          <span
            aria-hidden="true"
            className="size-2 shrink-0 rounded-full bg-brand-red"
          />

          {branch.address.state}

        </div>

      </div>

      {/* Card content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">

        {/* Branch name */}
        <h3 className="font-heading text-2xl font-black tracking-tight text-foreground">
          {branch.name}
        </h3>

        {/* Branch description */}
        {branch.description && (
          <p className="mt-2 text-sm leading-relaxed text-body-text">
            {branch.description}
          </p>
        )}

        {/* Branch information */}
        <div className="mt-5 space-y-5">

          {/* Address */}
          <div className="flex items-start gap-3">

            <MapPin
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0 text-brand-red"
            />

            <div className="min-w-0">

              <p className="text-sm font-bold text-foreground">
                Dirección
              </p>

              <address className="mt-1 text-sm leading-relaxed text-body-text not-italic">
                {fullAddress}
              </address>

            </div>

          </div>

          {/* Opening hours */}
          <div className="flex items-start gap-3 border-t border-foreground/10 pt-5">

            <Clock
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0 text-brand-red"
            />

            <div className="min-w-0">

              <p className="text-sm font-bold text-foreground">
                Horarios de atención
              </p>

              {branch.schedules.length > 0 ? (
                <ul className="mt-1 space-y-1">

                  {branch.schedules.map((schedule, index) => (
                    <li
                      key={`${schedule.days}-${index}`}
                      className="text-sm leading-relaxed text-body-text"
                    >
                      {schedule.days}:{" "}
                      {schedule.opensAt} – {schedule.closesAt}
                    </li>
                  ))}

                </ul>
              ) : (
                <p className="mt-1 text-sm text-muted">
                  Horario por confirmar
                </p>
              )}

            </div>

          </div>

          {/* Phone numbers */}
          {branch.phones.length > 0 && (
            <div className="flex items-start gap-3">

              <Phone
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-brand-red"
              />

              <div className="min-w-0">

                <p className="text-sm font-bold text-foreground">
                  {branch.phones.length === 1
                    ? "Teléfono"
                    : "Teléfonos"}
                </p>

                <ul className="mt-1 space-y-1">

                  {branch.phones.map((phone) => (
                    <li key={phone.number}>

                      <a
                        href={`tel:${phone.number}`}
                        className="text-sm text-body-text transition-colors hover:text-brand-red-dark hover:underline"
                      >
                        {phone.label}
                      </a>

                    </li>
                  ))}

                </ul>

              </div>

            </div>
          )}

          {/* Email */}
          {branch.email && (
            <div className="flex items-start gap-3">

              <Mail
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-brand-red"
              />

              <div className="min-w-0">

                <p className="text-sm font-bold text-foreground">
                  Correo electrónico
                </p>

                <a
                  href={`mailto:${branch.email}`}
                  className="mt-1 block text-sm break-all text-body-text transition-colors hover:text-brand-red-dark hover:underline"
                >
                  {branch.email}
                </a>

              </div>

            </div>
          )}

        </div>

        {/* Branch actions */}
        <div className="mt-auto pt-6">

          <div className="space-y-3 border-t border-foreground/10 pt-5">

            {/* Directions */}
            {branch.googleMapsUrl && (
              <a
                href={branch.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Cómo llegar a la sucursal ${branch.name} (abre en otra pestaña)`}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-orange px-4 py-3 font-heading text-sm font-bold text-foreground transition-colors hover:bg-brand-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
              >

                <Navigation
                  aria-hidden="true"
                  className="size-5 shrink-0"
                />

                Cómo llegar

                <ExternalLink
                  aria-hidden="true"
                  className="size-3.5 shrink-0"
                />

              </a>
            )}

            {/* Primary phone */}
            {primaryPhone && (
              <a
                href={`tel:${primaryPhone.number}`}
                aria-label={`Llamar a la sucursal ${branch.name}`}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-brand-red px-4 py-3 font-heading text-sm font-bold text-brand-red-dark transition-colors hover:bg-brand-red/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
              >

                <Phone
                  aria-hidden="true"
                  className="size-4 shrink-0"
                />

                Llamar a sucursal

              </a>
            )}

            {/* WhatsApp */}
            {whatsappNumber && (
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Contactar por WhatsApp a la sucursal ${branch.name} (abre en otra pestaña)`}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-whatsapp bg-whatsapp-light px-4 py-3 font-heading text-sm font-bold text-whatsapp-dark transition-colors hover:bg-whatsapp hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp"
              >

                <MessageCircle
                  aria-hidden="true"
                  className="size-5 shrink-0"
                />

                WhatsApp

              </a>
            )}

          </div>

        </div>

      </div>

    </article>
  );
}
