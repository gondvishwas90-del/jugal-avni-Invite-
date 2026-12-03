import { WEDDING_CONFIG } from "@/data/wedding";

export type AttendanceStatus = "attending" | "not_attending";

export interface RsvpRecord {
  id: string;
  fullName: string;
  /** Normalized 10+ digit phone string stored privately in local client persistence */
  mobileNumber: string;
  maskedMobile: string;
  status: AttendanceStatus;
  attendees: number;
  invitationLimit: number;
  otpVerified: boolean;
  otpPlaceholderMode: boolean;
  submittedAt: string;
  updatedAt: string;
}

export interface RsvpSubmissionInput {
  fullName: string;
  mobileNumber: string;
  status: AttendanceStatus;
  attendees: number;
}

export interface OtpPlaceholderState {
  status: "idle" | "placeholder_ready" | "verified_placeholder";
  message: string;
}

const STORAGE_KEY = "jugal_avni_rsvp_private_v1";

/**
 * Normalizes mobile number to digits while preserving leading country code if entered.
 */
export function normalizeMobile(raw: string): string {
  return raw.replace(/[^\d]/g, "");
}

/**
 * Masks a mobile number for private display (e.g. ******3210).
 */
export function maskMobile(raw: string): string {
  const digits = normalizeMobile(raw);
  if (digits.length <= 4) return "****";
  return `${"*".repeat(Math.max(4, digits.length - 4))}${digits.slice(-4)}`;
}

/**
 * Resolves the guest's invitation seat limit.
 * Future backend integration: replace with API response from `/api/rsvp/invite-limit`.
 */
export function resolveInvitationLimit(): number {
  return WEDDING_CONFIG.rsvp.defaultInvitationLimit;
}

function readPrivateStore(): Record<string, RsvpRecord> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, RsvpRecord>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function writePrivateStore(store: Record<string, RsvpRecord>): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function validateRsvpInput(
  input: RsvpSubmissionInput,
  invitationLimit: number
): string | null {
  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    return "Please enter your full name.";
  }

  const digits = normalizeMobile(input.mobileNumber);
  if (digits.length < 10 || digits.length > 15) {
    return "Please enter a valid 10-digit mobile number.";
  }

  if (input.status === "attending") {
    if (!Number.isInteger(input.attendees) || input.attendees < 1) {
      return "Please select at least 1 attendee when attending.";
    }
    if (input.attendees > invitationLimit) {
      return `Number of attendees cannot exceed your invitation limit of ${invitationLimit}.`;
    }
  }

  return null;
}

/**
 * Frontend RSVP service ready for seamless backend + OTP integration.
 */
export const rsvpService = {
  /**
   * Looks up only the requesting guest's private record by mobile number.
   * Never exposes a list of other guests.
   */
  async lookupByMobile(mobileNumber: string): Promise<RsvpRecord | null> {
    const key = normalizeMobile(mobileNumber);
    if (key.length < 10) return null;
    const store = readPrivateStore();
    return store[key] ?? null;
  },

  /**
   * Creates or updates the guest's RSVP locally and prepares payload for future backend API.
   */
  async saveRsvp(
    input: RsvpSubmissionInput,
    options?: { otpPlaceholderVerified?: boolean }
  ): Promise<{ record: RsvpRecord; isUpdate: boolean }> {
    const normalizedKey = normalizeMobile(input.mobileNumber);
    const invitationLimit = resolveInvitationLimit();
    const error = validateRsvpInput(input, invitationLimit);
    if (error) {
      throw new Error(error);
    }

    const store = readPrivateStore();
    const existing = store[normalizedKey];
    const now = new Date().toISOString();

    const record: RsvpRecord = {
      id: existing?.id ?? `rsvp_${normalizedKey.slice(-4)}_${Date.now().toString(36)}`,
      fullName: input.fullName.trim(),
      mobileNumber: normalizedKey,
      maskedMobile: maskMobile(normalizedKey),
      status: input.status,
      attendees: input.status === "attending" ? input.attendees : 0,
      invitationLimit,
      otpVerified: Boolean(options?.otpPlaceholderVerified),
      otpPlaceholderMode: true,
      submittedAt: existing?.submittedAt ?? now,
      updatedAt: now,
    };

    store[normalizedKey] = record;
    writePrivateStore(store);

    return { record, isUpdate: Boolean(existing) };
  },

  /**
   * Placeholder hook for future OTP dispatch (e.g. POST /api/rsvp/otp/send).
   */
  async requestOtpPlaceholder(mobileNumber: string): Promise<OtpPlaceholderState> {
    const digits = normalizeMobile(mobileNumber);
    if (digits.length < 10) {
      return {
        status: "idle",
        message: "Enter a valid mobile number to preview OTP verification.",
      };
    }
    return {
      status: "placeholder_ready",
      message:
        "OTP verification hook ready for backend integration. You may submit your RSVP directly right now.",
    };
  },
};
