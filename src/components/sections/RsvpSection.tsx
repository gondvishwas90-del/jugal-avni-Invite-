"use client";

import { useState } from "react";
import {
  CalendarCheck2,
  CheckCircle2,
  Lock,
  Minus,
  PencilLine,
  PhoneCall,
  Plus,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import { WEDDING_CONFIG } from "@/data/wedding";
import {
  resolveInvitationLimit,
  rsvpService,
  type AttendanceStatus,
  type OtpPlaceholderState,
  type RsvpRecord,
} from "@/lib/rsvp-service";
import Image from "next/image";
import { SectionHeader } from "@/components/ornaments/RoyalDivider";
import { MandalaPattern } from "@/components/ornaments/MandalaPattern";
import { RoyalCornerOrnament } from "@/components/ornaments/PalaceArch";
import { ScrollReveal } from "@/components/ornaments/ScrollReveal";
import { cn } from "@/lib/utils";

export function RsvpSection() {
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [status, setStatus] = useState<AttendanceStatus>("attending");
  const [attendees, setAttendees] = useState(1);

  const [lookupMobile, setLookupMobile] = useState("");
  const [lookupMessage, setLookupMessage] = useState<string | null>(null);
  const [showLookupPanel, setShowLookupPanel] = useState(false);

  const [otpPlaceholder, setOtpPlaceholder] = useState<OtpPlaceholderState>({
    status: "idle",
    message:
      "OTP verification will activate automatically once backend SMS integration is connected.",
  });

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmedRecord, setConfirmedRecord] = useState<RsvpRecord | null>(null);
  const [wasUpdate, setWasUpdate] = useState(false);

  const invitationLimit = resolveInvitationLimit();

  const handleStatusChange = (nextStatus: AttendanceStatus) => {
    setStatus(nextStatus);
    if (nextStatus === "not_attending") {
      setAttendees(0);
    } else if (attendees < 1) {
      setAttendees(1);
    }
  };

  const handleAttendeeDelta = (delta: number) => {
    setAttendees((prev) => {
      const next = prev + delta;
      if (next < 1) return 1;
      if (next > invitationLimit) return invitationLimit;
      return next;
    });
  };

  const handleLookupExisting = async () => {
    setLookupMessage(null);
    const existing = await rsvpService.lookupByMobile(lookupMobile);
    if (!existing) {
      setLookupMessage(
        "No prior local RSVP found for that mobile number on this device. Please submit your RSVP below."
      );
      return;
    }

    setFullName(existing.fullName);
    setMobileNumber(existing.mobileNumber);
    setStatus(existing.status);
    setAttendees(existing.status === "attending" ? Math.max(1, existing.attendees) : 0);
    setConfirmedRecord(null);
    setErrorMessage(null);
    setLookupMessage(
      `Loaded private RSVP for ${existing.fullName} (${existing.maskedMobile}). Update your details below and save.`
    );
  };

  const handleOtpPreview = async () => {
    const res = await rsvpService.requestOtpPlaceholder(mobileNumber);
    setOtpPlaceholder(res);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSubmitting(true);

    try {
      const result = await rsvpService.saveRsvp(
        {
          fullName,
          mobileNumber,
          status,
          attendees: status === "attending" ? attendees : 0,
        },
        { otpPlaceholderVerified: otpPlaceholder.status === "verified_placeholder" }
      );
      setConfirmedRecord(result.record);
      setWasUpdate(result.isUpdate);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Unable to save RSVP. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditConfirmed = () => {
    if (!confirmedRecord) return;
    setFullName(confirmedRecord.fullName);
    setMobileNumber(confirmedRecord.mobileNumber);
    setStatus(confirmedRecord.status);
    setAttendees(
      confirmedRecord.status === "attending" ? Math.max(1, confirmedRecord.attendees) : 0
    );
    setConfirmedRecord(null);
  };

  return (
    <section
      id="rsvp"
      className="bg-royal-gradient-deep relative overflow-hidden px-4 py-20 text-[#fdf9f3] sm:px-6 sm:py-24 lg:px-8"
    >
      {/* Subtle Ambient Mandala & Royal Spotlight */}
      <MandalaPattern className="pointer-events-none absolute top-1/2 left-1/2 h-[580px] w-[580px] -translate-x-1/2 -translate-y-1/2 opacity-[0.07]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 58%, rgba(232,203,131,0.14) 0%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeader
            light
            eyebrow="Kindly Respond"
            title="RSVP &amp; Guest Details"
            subtitle={`Please confirm your presence on or before ${WEDDING_CONFIG.rsvp.deadlineLabel}.`}
          />
        </ScrollReveal>

        {/* Mobile/Tablet Welcoming Couple Cutouts Above Card */}
        <ScrollReveal delayMs={60} className="mt-8 flex items-end justify-center gap-3 lg:hidden">
          <div className="relative h-44 w-28 sm:h-52 sm:w-32">
            <div
              aria-hidden="true"
              className="absolute inset-x-2 bottom-2 h-24 rounded-full bg-[#e8cb83]/20 blur-xl"
            />
            <Image
              src="/images/groom-jugal-cutout.png"
              alt="Groom Jugal welcoming guests"
              fill
              sizes="128px"
              className="object-contain object-bottom drop-shadow-[0_14px_20px_rgba(0,0,0,0.45)]"
            />
          </div>
          <div className="relative h-44 w-28 sm:h-52 sm:w-32">
            <div
              aria-hidden="true"
              className="absolute inset-x-2 bottom-2 h-24 rounded-full bg-[#e8cb83]/20 blur-xl"
            />
            <Image
              src="/images/bride-avni-cutout.png"
              alt="Bride Avni welcoming guests"
              fill
              sizes="128px"
              className="object-contain object-bottom drop-shadow-[0_14px_20px_rgba(0,0,0,0.45)]"
            />
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={100} className="-mt-3 lg:mt-12">
          <div className="relative flex items-end justify-center gap-2 xl:gap-5">
            {/* Desktop Left Cutout: Groom Jugal */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative hidden shrink-0 lg:block lg:h-[500px] lg:w-[190px] xl:h-[540px] xl:w-[225px]"
            >
              <div
                className="absolute inset-x-2 bottom-8 h-64 rounded-full opacity-75 blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(232,203,131,0.34) 0%, rgba(216,30,91,0.16) 55%, transparent 75%)",
                }}
              />
              <Image
                src="/images/groom-jugal-cutout.png"
                alt="Groom Jugal welcoming guests"
                fill
                sizes="225px"
                className="object-contain object-bottom drop-shadow-[0_24px_30px_rgba(0,0,0,0.55)]"
              />
            </div>

            {/* Center Royal RSVP Folio */}
            <div className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#e8cb83]/60 bg-gradient-to-b from-[#fffdf9] via-[#fffaf0] to-[#fdf3e3] p-6 text-[#360918] shadow-[0_32px_80px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(255,255,255,0.8)] sm:p-10">
              {/* Inner Engraved Gold Frame & Corner Filigree */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 rounded-[18px] border border-[#c6963a]/28"
              />
              <RoyalCornerOrnament className="pointer-events-none absolute top-2.5 left-2.5 h-9 w-9 text-[#c6963a]/60" />
              <RoyalCornerOrnament
                flipX
                className="pointer-events-none absolute top-2.5 right-2.5 h-9 w-9 text-[#c6963a]/60"
              />
              <RoyalCornerOrnament
                flipY
                className="pointer-events-none absolute bottom-2.5 left-2.5 h-9 w-9 text-[#c6963a]/60"
              />
              <RoyalCornerOrnament
                flipX
                flipY
                className="pointer-events-none absolute right-2.5 bottom-2.5 h-9 w-9 text-[#c6963a]/60"
              />

              <div className="relative z-10">
            {/* Deadline & Privacy Header Strip */}
            <div className="flex flex-col gap-3 rounded-2xl border border-[#c6963a]/35 bg-[#fdf6eb] p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#7f1030]">
                <CalendarCheck2 className="h-5 w-5 shrink-0 text-[#9b1641]" />
                <span>
                  RSVP Deadline: <strong>{WEDDING_CONFIG.rsvp.deadlineLabel}</strong>
                </span>
              </div>

              <button
                type="button"
                onClick={() => setShowLookupPanel((prev) => !prev)}
                className="inline-flex cursor-pointer items-center gap-1.5 self-start rounded-full border border-[#c6963a]/55 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#7f1030] transition-colors hover:bg-[#f6eadb] sm:self-auto"
              >
                <PencilLine className="h-3.5 w-3.5" />
                <span>{showLookupPanel ? "Hide RSVP Lookup" : "Update Existing RSVP"}</span>
              </button>
            </div>

            {/* Update Existing RSVP Lookup Drawer */}
            {showLookupPanel ? (
              <div className="mt-4 rounded-2xl border border-[#c6963a]/35 bg-[#faf1e3] p-4">
                <p className="text-xs font-medium text-[#5c2031]">
                  Enter the mobile number you used earlier to load and update your private RSVP:
                </p>
                <div className="mt-2.5 flex flex-col gap-2 sm:flex-row">
                  <input
                    type="tel"
                    value={lookupMobile}
                    onChange={(e) => setLookupMobile(e.target.value)}
                    placeholder="Enter your mobile number"
                    className="flex-1 rounded-xl border border-[#c6963a]/45 bg-white px-4 py-2.5 text-sm text-[#360918] placeholder:text-[#9c7880] focus:border-[#9b1641] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleLookupExisting}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#7f1030] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#fdf9f3] uppercase transition-colors hover:bg-[#9b1641]"
                  >
                    <Search className="h-3.5 w-3.5" />
                    <span>Find My RSVP</span>
                  </button>
                </div>
                {lookupMessage ? (
                  <p className="mt-2 text-xs text-[#6b3946]">{lookupMessage}</p>
                ) : null}
              </div>
            ) : null}

            {/* Confirmation View */}
            {confirmedRecord ? (
              <div className="mt-6 rounded-2xl border border-[#c6963a]/45 bg-gradient-to-b from-[#fdf9f2] to-[#f8ecd9] p-6 text-center sm:p-8">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#8c1238]" />
                <h3 className="mt-3 font-serif text-3xl font-semibold text-[#360918]">
                  {wasUpdate ? "Your RSVP Has Been Updated" : "Thank You! RSVP Confirmed"}
                </h3>
                <p className="mt-2 text-sm text-[#653543]">
                  We have recorded your response privately for The Panchal Family celebrations.
                </p>

                <dl className="mx-auto mt-6 grid max-w-lg grid-cols-1 gap-3 text-left sm:grid-cols-2">
                  <div className="rounded-xl border border-[#c6963a]/30 bg-white/85 px-4 py-3">
                    <dt className="text-[11px] font-semibold tracking-wider text-[#9b1641] uppercase">
                      Guest Name
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-[#360918]">
                      {confirmedRecord.fullName}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-[#c6963a]/30 bg-white/85 px-4 py-3">
                    <dt className="text-[11px] font-semibold tracking-wider text-[#9b1641] uppercase">
                      Mobile (Private)
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-[#360918]">
                      {confirmedRecord.maskedMobile}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-[#c6963a]/30 bg-white/85 px-4 py-3">
                    <dt className="text-[11px] font-semibold tracking-wider text-[#9b1641] uppercase">
                      Response
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-[#360918]">
                      {confirmedRecord.status === "attending"
                        ? "Joyfully Attending"
                        : "Regretfully Unable to Attend"}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-[#c6963a]/30 bg-white/85 px-4 py-3">
                    <dt className="text-[11px] font-semibold tracking-wider text-[#9b1641] uppercase">
                      Attendees Confirmed
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-[#360918]">
                      {confirmedRecord.status === "attending"
                        ? `${confirmedRecord.attendees} of ${confirmedRecord.invitationLimit} max`
                        : "0"}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleEditConfirmed}
                  className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#8c1238]/35 bg-white px-5 py-2.5 text-xs font-semibold tracking-wider text-[#8c1238] uppercase transition-colors hover:bg-[#f6eadb]"
                >
                  <PencilLine className="h-3.5 w-3.5" />
                  <span>Update My RSVP</span>
                </button>
              </div>
            ) : (
              /* RSVP Form */
              <form onSubmit={handleSubmit} className="mt-6 space-y-6" noValidate>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="rsvp-full-name"
                      className="block text-xs font-semibold tracking-wider text-[#5c2031] uppercase"
                    >
                      Full Name <span className="text-[#b91c1c]">*</span>
                    </label>
                    <input
                      id="rsvp-full-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className="mt-2 w-full rounded-xl border border-[#c6963a]/45 bg-[#fdfaf5] px-4 py-3 text-sm text-[#360918] placeholder:text-[#9c7880] focus:border-[#9b1641] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label
                      htmlFor="rsvp-mobile"
                      className="block text-xs font-semibold tracking-wider text-[#5c2031] uppercase"
                    >
                      Mobile Number <span className="text-[#b91c1c]">*</span>
                    </label>
                    <div className="relative mt-2">
                      <PhoneCall className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9b1641]/70" />
                      <input
                        id="rsvp-mobile"
                        type="tel"
                        required
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        placeholder="+91 98XXXXXXXX"
                        className="w-full rounded-xl border border-[#c6963a]/45 bg-[#fdfaf5] py-3 pr-4 pl-10 text-sm text-[#360918] placeholder:text-[#9c7880] focus:border-[#9b1641] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Attending / Not Attending */}
                <div>
                  <span className="block text-xs font-semibold tracking-wider text-[#5c2031] uppercase">
                    Will you grace the celebrations? <span className="text-[#b91c1c]">*</span>
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => handleStatusChange("attending")}
                      className={cn(
                        "flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all",
                        status === "attending"
                          ? "border-[#9b1641] bg-[#9b1641]/8 text-[#360918] shadow-sm"
                          : "border-[#c6963a]/40 bg-[#fdfaf5] text-[#6b3946] hover:bg-[#f8efe2]"
                      )}
                    >
                      <div>
                        <p className="text-sm font-semibold">Attending</p>
                        <p className="text-xs opacity-80">Joyfully accept the invitation</p>
                      </div>
                      <span
                        className={cn(
                          "h-4 w-4 rounded-full border-2",
                          status === "attending"
                            ? "border-[#9b1641] bg-[#9b1641]"
                            : "border-[#c6963a]/60"
                        )}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleStatusChange("not_attending")}
                      className={cn(
                        "flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all",
                        status === "not_attending"
                          ? "border-[#9b1641] bg-[#9b1641]/8 text-[#360918] shadow-sm"
                          : "border-[#c6963a]/40 bg-[#fdfaf5] text-[#6b3946] hover:bg-[#f8efe2]"
                      )}
                    >
                      <div>
                        <p className="text-sm font-semibold">Not Attending</p>
                        <p className="text-xs opacity-80">Sending warm blessings from afar</p>
                      </div>
                      <span
                        className={cn(
                          "h-4 w-4 rounded-full border-2",
                          status === "not_attending"
                            ? "border-[#9b1641] bg-[#9b1641]"
                            : "border-[#c6963a]/60"
                        )}
                      />
                    </button>
                  </div>
                </div>

                {/* Number of Attendees (Strict Invitation Limit Guard) */}
                <div className="rounded-2xl border border-[#c6963a]/35 bg-[#fdfaf5] p-4 sm:p-5">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <label
                        htmlFor="rsvp-attendees-count"
                        className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#5c2031] uppercase"
                      >
                        <Users className="h-4 w-4 text-[#9b1641]" />
                        <span>Number of Attendees</span>
                      </label>
                      <p className="mt-1 text-xs text-[#6b3946]">
                        Maximum allowed per invitation:{" "}
                        <strong className="text-[#7f1030]">
                          {invitationLimit} {invitationLimit === 1 ? "guest" : "guests"}
                        </strong>
                        . Attendees cannot exceed your invitation limit.
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        disabled={status === "not_attending" || attendees <= 1}
                        onClick={() => handleAttendeeDelta(-1)}
                        aria-label="Decrease number of attendees"
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#c6963a]/55 bg-white text-[#360918] transition-colors hover:bg-[#f6eadb] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Minus className="h-4 w-4" />
                      </button>

                      <span
                        id="rsvp-attendees-count"
                        className="w-10 text-center font-serif text-2xl font-semibold text-[#360918] tabular-nums"
                      >
                        {status === "not_attending" ? 0 : attendees}
                      </span>

                      <button
                        type="button"
                        disabled={status === "not_attending" || attendees >= invitationLimit}
                        onClick={() => handleAttendeeDelta(1)}
                        aria-label="Increase number of attendees"
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#c6963a]/55 bg-white text-[#360918] transition-colors hover:bg-[#f6eadb] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Future OTP Verification & Backend Integration Placeholder */}
                <div className="rounded-2xl border border-dashed border-[#c6963a]/55 bg-[#faf4ea] p-4">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div className="flex items-start gap-2.5">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#9b1641]" />
                      <div>
                        <p className="text-xs font-semibold tracking-wide text-[#5c2031] uppercase">
                          OTP Verification (Future Backend Hook)
                        </p>
                        <p className="mt-0.5 text-xs text-[#6b3946]">
                          {otpPlaceholder.message}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleOtpPreview}
                      className="shrink-0 cursor-pointer rounded-full border border-[#c6963a]/60 bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#7f1030] transition-colors hover:bg-[#f6eadb]"
                    >
                      Check OTP Status
                    </button>
                  </div>
                </div>

                {errorMessage ? (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
                  >
                    {errorMessage}
                  </p>
                ) : null}

                <div className="flex flex-col items-center justify-between gap-4 border-t border-[#c6963a]/25 pt-5 sm:flex-row">
                  <p className="flex items-center gap-2 text-xs text-[#6b3946]">
                    <Lock className="h-3.5 w-3.5 shrink-0 text-[#9b1641]" />
                    <span>{WEDDING_CONFIG.rsvp.privacyNotice}</span>
                  </p>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="bg-royal-gradient w-full shrink-0 cursor-pointer rounded-full border border-[#e8cb83]/70 px-8 py-3.5 text-sm font-semibold tracking-wider text-[#fdf9f3] uppercase shadow-[0_12px_28px_-10px_rgba(140,18,56,0.45)] transition-all hover:-translate-y-0.5 disabled:opacity-60 sm:w-auto"
                  >
                    {submitting ? "Saving..." : "Confirm RSVP"}
                  </button>
                </div>
              </form>
            )}
              </div>
            </div>

            {/* Desktop Right Cutout: Bride Avni */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative hidden shrink-0 lg:block lg:h-[500px] lg:w-[205px] xl:h-[540px] xl:w-[240px]"
            >
              <div
                className="absolute inset-x-2 bottom-8 h-64 rounded-full opacity-75 blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(232,203,131,0.34) 0%, rgba(216,30,91,0.16) 55%, transparent 75%)",
                }}
              />
              <Image
                src="/images/bride-avni-cutout.png"
                alt="Bride Avni welcoming guests"
                fill
                sizes="240px"
                className="object-contain object-bottom drop-shadow-[0_24px_30px_rgba(0,0,0,0.55)]"
              />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
