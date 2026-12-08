'use client';

import { useState, useRef, useEffect, type FormEvent } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import {
  Gift,
  User,
  Phone,
  Mail,
  Users,
  MapPin,
  MessageSquare,
  ArrowRight,
  ShieldCheck,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Check,
  Info,
  Loader2,
  ChevronDown,
} from 'lucide-react';
import { EVENT_CONFIG } from '@/lib/campaign-data';
import {
  GUEST_OPTIONS,
  validateRegistrationInput,
  type RegistrationFieldErrors,
} from '@/lib/validation';

interface SubmissionState {
  status: 'idle' | 'submitting' | 'verified' | 'unconfigured' | 'error';
  message?: string;
  referenceId?: string;
  attendeeName?: string;
  guests?: string;
  missingIntegration?: string;
}

function generateIdempotencyKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `fp-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export default function RegistrationCard() {
  const prefersReducedMotion = useReducedMotion();
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [guests, setGuests] = useState('');
  const [city, setCity] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [website, setWebsite] = useState('');
  const [sameAsMobile, setSameAsMobile] = useState(false);
  const [showPrivacyDetails, setShowPrivacyDetails] = useState(false);
  const [guestsDropdownOpen, setGuestsDropdownOpen] = useState(false);

  const [errors, setErrors] = useState<RegistrationFieldErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({
    status: 'idle',
  });

  const idempotencyKeyRef = useRef<string>(generateIdempotencyKey());
  const inFlightRef = useRef<boolean>(false);
  const guestsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!guestsDropdownOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (
        guestsContainerRef.current &&
        !guestsContainerRef.current.contains(event.target as Node)
      ) {
        setGuestsDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setGuestsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [guestsDropdownOpen]);

  const selectedGuestLabel =
    GUEST_OPTIONS.find((opt) => opt.value === guests)?.label ?? '';

  const handleMobileChange = (value: string) => {
    setMobile(value);
    if (sameAsMobile) {
      setWhatsapp(value);
    }
    if (errors.mobile) {
      setErrors((prev) => ({ ...prev, mobile: undefined }));
    }
    if (sameAsMobile && errors.whatsapp) {
      setErrors((prev) => ({ ...prev, whatsapp: undefined }));
    }
  };

  const handleSameAsMobileToggle = (checked: boolean) => {
    setSameAsMobile(checked);
    if (checked) {
      setWhatsapp(mobile);
      if (errors.whatsapp) {
        setErrors((prev) => ({ ...prev, whatsapp: undefined }));
      }
    }
  };

  const handleWhatsappChange = (value: string) => {
    setWhatsapp(value);
    if (sameAsMobile && value !== mobile) {
      setSameAsMobile(false);
    }
    if (errors.whatsapp) {
      setErrors((prev) => ({ ...prev, whatsapp: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (inFlightRef.current || submission.status === 'verified') return;

    const validation = validateRegistrationInput({
      fullName,
      mobile,
      email,
      guests,
      city,
      whatsapp: sameAsMobile ? mobile : whatsapp,
      sameAsMobile,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmission({
        status: 'error',
        message: 'Please review the highlighted fields before submitting.',
      });
      return;
    }

    setErrors({});
    inFlightRef.current = true;
    setSubmission({ status: 'submitting' });

    try {
      const res = await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: validation.sanitized.fullName,
          mobile: validation.sanitized.mobile,
          email: validation.sanitized.email,
          guests: validation.sanitized.guests,
          city: validation.sanitized.city,
          whatsapp: validation.sanitized.whatsapp,
          sameAsMobile,
          idempotencyKey: idempotencyKeyRef.current,
          website,
        }),
      });

      const data = await res.json();

      if (res.ok && data.ok && data.verified) {
        setSubmission({
          status: 'verified',
          referenceId: data.referenceId,
          attendeeName: data.attendeeName,
          guests: data.guests,
          message:
            'Your complimentary Felix Plaza entry pass registration has been verified and recorded.',
        });
        return;
      }

      if (data.code === 'VALIDATION_ERROR' && data.errors) {
        setErrors(data.errors);
        setSubmission({
          status: 'error',
          message:
            data.message || 'Please check the highlighted fields and try again.',
        });
        return;
      }

      if (res.status === 503 && data.code === 'BACKEND_NOT_CONFIGURED') {
        setSubmission({
          status: 'unconfigured',
          message: data.message,
          missingIntegration: data.missingIntegration,
        });
        return;
      }

      setSubmission({
        status: 'error',
        message:
          data.message ||
          'We could not complete your registration right now. Please try again.',
      });
    } catch {
      setSubmission({
        status: 'error',
        message:
          'Network error while submitting your registration. Please check your connection and try again.',
      });
    } finally {
      inFlightRef.current = false;
    }
  };

  const handleResetForAnother = () => {
    idempotencyKeyRef.current = generateIdempotencyKey();
    setFullName('');
    setMobile('');
    setEmail('');
    setGuests('');
    setCity('');
    setWhatsapp('');
    setSameAsMobile(false);
    setErrors({});
    setSubmission({ status: 'idle' });
  };

  const isSubmitting = submission.status === 'submitting';

  return (
    <motion.section
      aria-labelledby="registration-heading"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.55,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="bg-ivory-paper relative flex h-full flex-col overflow-hidden rounded-[7px] border border-[#D9B46C]/75"
    >
      {/* Top Form Area */}
      <div className="relative z-10 px-6 pt-7 pb-3 sm:px-9 sm:pt-8 sm:pb-4">
        {/* Complimentary Entry Pass Header Badge */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-[7px] border border-[#DFC18A] bg-[#F8E7C5]/90 px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[#780B0D] uppercase">
            <Gift className="h-3.5 w-3.5 text-[#8B1114]" aria-hidden="true" />
            <span>COMPLIMENTARY ENTRY PASS</span>
          </div>
        </div>

        {/* Heading & Intro */}
        <h2
          id="registration-heading"
          className="font-display mt-3.5 text-center text-[24px] leading-tight font-bold tracking-[0.05em] text-[#780B0D] uppercase sm:text-[29px]"
        >
          RESERVE YOUR PLACE
        </h2>
        <p className="mx-auto mt-2 max-w-[420px] text-center text-[13.5px] leading-relaxed text-[#4E3B31] sm:text-[14px]">
          Join us for a magical Christmas experience filled with joy, music, and
          festive activities for the whole family.
        </p>

        {/* Thin Decorative Golden Divider */}
        <div
          aria-hidden="true"
          className="mx-auto my-4 flex items-center justify-center gap-3"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D9B46C]/70 to-[#D9B46C]" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#D9B46C]" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#D9B46C]/70 to-[#D9B46C]" />
        </div>

        {/* Verified Pass Confirmation State (only shown after verified server 200/201) */}
        {submission.status === 'verified' ? (
          <div
            role="status"
            aria-live="polite"
            className="my-4 rounded-[7px] border border-[#234D39]/35 bg-[#F4FBF7] p-5 text-center"
          >
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-[7px] bg-[#234D39] text-[#FFF4DF]">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="font-display mt-3 text-[20px] font-bold tracking-[0.04em] text-[#234D39]">
              Reservation Confirmed
            </h3>
            <p className="mt-1.5 text-sm text-[#33251F]">
              Thank you, <strong>{submission.attendeeName}</strong>. Your
              complimentary pass for{' '}
              <strong>
                {submission.guests}{' '}
                {submission.guests === '1' ? 'Guest' : 'Guests'}
              </strong>{' '}
              has been verified.
            </p>
            {submission.referenceId && (
              <div className="mt-3 inline-block rounded-[7px] border border-[#234D39]/25 bg-white px-4 py-2 text-xs font-semibold tracking-wider text-[#234D39] tabular-nums">
                PASS REFERENCE: {submission.referenceId}
              </div>
            )}
            <div className="mt-4">
              <button
                type="button"
                onClick={handleResetForAnother}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[7px] border border-[#780B0D]/30 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-[#780B0D] transition-colors hover:bg-[#FFF4DF] focus-visible:ring-2 focus-visible:ring-[#8B1114] focus-visible:outline-none"
              >
                Register Another Family Member
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Hidden anti-spam honeypot field (invisible to human visitors and screen readers) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
            >
              <label htmlFor="reg-website">Website</label>
              <input
                id="reg-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            {/* Two-column desktop form grid with generous breathing room */}
            <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
              {/* 1. Full Name * */}
              <div>
                <label
                  htmlFor="reg-full-name"
                  className="mb-2 flex items-center gap-1.5 text-[11px] font-bold tracking-[0.06em] text-[#5B1C1B] uppercase"
                >
                  <User
                    className="h-3.5 w-3.5 shrink-0 text-[#8B1114]"
                    aria-hidden="true"
                  />
                  <span>
                    FULL NAME <span className="text-[#A61919]">*</span>
                  </span>
                </label>
                <input
                  id="reg-full-name"
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName)
                      setErrors((p) => ({ ...p, fullName: undefined }));
                  }}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={
                    errors.fullName ? 'err-full-name' : undefined
                  }
                  className={`h-12 w-full rounded-[7px] border bg-[#FFFDF9] px-4 text-[14px] text-[#33251F] placeholder:text-[#8E7B6D] transition-colors focus:border-[#8B1114] focus:ring-2 focus:ring-[#D9B46C]/50 focus:outline-none ${
                    errors.fullName
                      ? 'border-[#A61919] bg-[#FFF7F6]'
                      : 'border-[#DEC9A8]'
                  }`}
                />
                {errors.fullName && (
                  <p
                    id="err-full-name"
                    className="mt-1.5 flex items-center gap-1 text-[11.5px] font-medium text-[#A61919]"
                  >
                    <AlertCircle
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>

              {/* 2. Mobile Number * */}
              <div>
                <label
                  htmlFor="reg-mobile"
                  className="mb-2 flex items-center gap-1.5 text-[11px] font-bold tracking-[0.06em] text-[#5B1C1B] uppercase"
                >
                  <Phone
                    className="h-3.5 w-3.5 shrink-0 text-[#8B1114]"
                    aria-hidden="true"
                  />
                  <span>
                    MOBILE NUMBER <span className="text-[#A61919]">*</span>
                  </span>
                </label>
                <input
                  id="reg-mobile"
                  name="mobile"
                  type="tel"
                  inputMode="numeric"
                  required
                  autoComplete="tel"
                  maxLength={14}
                  value={mobile}
                  onChange={(e) => handleMobileChange(e.target.value)}
                  placeholder="10-digit mobile number"
                  aria-invalid={Boolean(errors.mobile)}
                  aria-describedby={errors.mobile ? 'err-mobile' : undefined}
                  className={`h-12 w-full rounded-[7px] border bg-[#FFFDF9] px-4 text-[14px] text-[#33251F] placeholder:text-[#8E7B6D] tabular-nums transition-colors focus:border-[#8B1114] focus:ring-2 focus:ring-[#D9B46C]/50 focus:outline-none ${
                    errors.mobile
                      ? 'border-[#A61919] bg-[#FFF7F6]'
                      : 'border-[#DEC9A8]'
                  }`}
                />
                {errors.mobile && (
                  <p
                    id="err-mobile"
                    className="mt-1.5 flex items-center gap-1 text-[11.5px] font-medium text-[#A61919]"
                  >
                    <AlertCircle
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{errors.mobile}</span>
                  </p>
                )}
              </div>

              {/* 3. Email Address (optional) */}
              <div>
                <label
                  htmlFor="reg-email"
                  className="mb-2 flex items-center gap-1.5 text-[11px] font-bold tracking-[0.06em] text-[#5B1C1B] uppercase"
                >
                  <Mail
                    className="h-3.5 w-3.5 shrink-0 text-[#8B1114]"
                    aria-hidden="true"
                  />
                  <span>
                    EMAIL ADDRESS{' '}
                    <span className="font-normal tracking-normal text-[#7B6556] lowercase">
                      (optional)
                    </span>
                  </span>
                </label>
                <div className="relative">
                  <input
                    id="reg-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email)
                        setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                    className={`h-12 w-full rounded-[7px] border bg-[#FFFDF9] pr-10 pl-4 text-[14px] text-[#33251F] placeholder:text-[#8E7B6D] transition-colors focus:border-[#8B1114] focus:ring-2 focus:ring-[#D9B46C]/50 focus:outline-none ${
                      errors.email
                        ? 'border-[#A61919] bg-[#FFF7F6]'
                        : 'border-[#DEC9A8]'
                    }`}
                  />
                  <Mail
                    className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#9B8573]"
                    aria-hidden="true"
                  />
                </div>
                {errors.email && (
                  <p
                    id="err-email"
                    className="mt-1.5 flex items-center gap-1 text-[11.5px] font-medium text-[#A61919]"
                  >
                    <AlertCircle
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              {/* 4. Number of Guests * */}
              <div>
                <label
                  htmlFor="reg-guests"
                  className="mb-2 flex items-center gap-1.5 text-[11px] font-bold tracking-[0.06em] text-[#5B1C1B] uppercase"
                >
                  <Users
                    className="h-3.5 w-3.5 shrink-0 text-[#8B1114]"
                    aria-hidden="true"
                  />
                  <span>
                    NUMBER OF GUESTS <span className="text-[#A61919]">*</span>
                  </span>
                </label>
                <div ref={guestsContainerRef} className="relative">
                  <button
                    id="reg-guests"
                    type="button"
                    role="combobox"
                    aria-haspopup="listbox"
                    aria-expanded={guestsDropdownOpen}
                    aria-controls="reg-guests-listbox"
                    aria-invalid={Boolean(errors.guests)}
                    aria-describedby={errors.guests ? 'err-guests' : undefined}
                    onClick={() => setGuestsDropdownOpen((prev) => !prev)}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                        e.preventDefault();
                        if (!guestsDropdownOpen) {
                          setGuestsDropdownOpen(true);
                        } else {
                          const currentIdx = GUEST_OPTIONS.findIndex(
                            (o) => o.value === guests
                          );
                          const delta = e.key === 'ArrowDown' ? 1 : -1;
                          const nextIdx =
                            currentIdx === -1
                              ? 0
                              : (currentIdx + delta + GUEST_OPTIONS.length) %
                                GUEST_OPTIONS.length;
                          setGuests(GUEST_OPTIONS[nextIdx].value);
                          if (errors.guests)
                            setErrors((p) => ({ ...p, guests: undefined }));
                        }
                      }
                    }}
                    className={`flex h-12 w-full cursor-pointer items-center justify-between gap-2 rounded-[7px] border bg-[#FFFDF9] px-4 text-left text-[14px] transition-colors focus:border-[#8B1114] focus:ring-2 focus:ring-[#D9B46C]/50 focus:outline-none ${
                      guests ? 'text-[#33251F]' : 'text-[#8E7B6D]'
                    } ${
                      errors.guests
                        ? 'border-[#A61919] bg-[#FFF7F6]'
                        : guestsDropdownOpen
                          ? 'border-[#8B1114] ring-2 ring-[#D9B46C]/45'
                          : 'border-[#DEC9A8]'
                    }`}
                  >
                    <span className="truncate">
                      {selectedGuestLabel || 'Select guests'}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#7B6556] transition-transform duration-200 ${
                        guestsDropdownOpen ? 'rotate-180 text-[#8B1114]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {guestsDropdownOpen && (
                    <ul
                      id="reg-guests-listbox"
                      role="listbox"
                      aria-label="Number of guests"
                      className="absolute top-full left-0 z-30 mt-1.5 w-full overflow-hidden rounded-[7px] border border-[#D9B46C] bg-[#FFFDF9] py-1 shadow-[0_12px_28px_rgba(68,12,14,0.2)]"
                    >
                      {GUEST_OPTIONS.map((option) => {
                        const isSelected = guests === option.value;
                        return (
                          <li
                            key={option.value}
                            role="option"
                            aria-selected={isSelected}
                          >
                            <button
                              type="button"
                              onClick={() => {
                                setGuests(option.value);
                                setGuestsDropdownOpen(false);
                                if (errors.guests)
                                  setErrors((p) => ({
                                    ...p,
                                    guests: undefined,
                                  }));
                              }}
                              className={`flex w-full cursor-pointer items-center justify-between px-4 py-2.5 text-left text-[14px] transition-colors ${
                                isSelected
                                  ? 'bg-[#7D0E12] font-medium text-[#FFF4DF]'
                                  : 'text-[#33251F] hover:bg-[#F7E9CB] hover:text-[#780B0D]'
                              }`}
                            >
                              <span>{option.label}</span>
                              {isSelected && (
                                <Check
                                  className="h-3.5 w-3.5 shrink-0 text-[#F2D59B]"
                                  aria-hidden="true"
                                />
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
                {errors.guests && (
                  <p
                    id="err-guests"
                    className="mt-1.5 flex items-center gap-1 text-[11.5px] font-medium text-[#A61919]"
                  >
                    <AlertCircle
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{errors.guests}</span>
                  </p>
                )}
              </div>

              {/* 5. City / Location (optional) */}
              <div>
                <label
                  htmlFor="reg-city"
                  className="mb-2 flex items-center gap-1.5 text-[11px] font-bold tracking-[0.06em] text-[#5B1C1B] uppercase"
                >
                  <MapPin
                    className="h-3.5 w-3.5 shrink-0 text-[#8B1114]"
                    aria-hidden="true"
                  />
                  <span>
                    CITY / LOCATION{' '}
                    <span className="font-normal tracking-normal text-[#7B6556] lowercase">
                      (optional)
                    </span>
                  </span>
                </label>
                <input
                  id="reg-city"
                  name="city"
                  type="text"
                  autoComplete="address-level2"
                  maxLength={80}
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value);
                    if (errors.city)
                      setErrors((p) => ({ ...p, city: undefined }));
                  }}
                  placeholder="e.g. Gurugram, Delhi NCR"
                  aria-invalid={Boolean(errors.city)}
                  aria-describedby={errors.city ? 'err-city' : undefined}
                  className={`h-12 w-full rounded-[7px] border bg-[#FFFDF9] px-4 text-[14px] text-[#33251F] placeholder:text-[#8E7B6D] transition-colors focus:border-[#8B1114] focus:ring-2 focus:ring-[#D9B46C]/50 focus:outline-none ${
                    errors.city
                      ? 'border-[#A61919] bg-[#FFF7F6]'
                      : 'border-[#DEC9A8]'
                  }`}
                />
                {errors.city && (
                  <p
                    id="err-city"
                    className="mt-1.5 flex items-center gap-1 text-[11.5px] font-medium text-[#A61919]"
                  >
                    <AlertCircle
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{errors.city}</span>
                  </p>
                )}
              </div>

              {/* 6. WhatsApp Number + Same as mobile checkbox neatly placed below input */}
              <div>
                <label
                  htmlFor="reg-whatsapp"
                  className="mb-2 flex items-center gap-1.5 text-[11px] font-bold tracking-[0.06em] text-[#5B1C1B] uppercase"
                >
                  <MessageSquare
                    className="h-3.5 w-3.5 shrink-0 text-[#8B1114]"
                    aria-hidden="true"
                  />
                  <span>WHATSAPP NUMBER</span>
                </label>
                <input
                  id="reg-whatsapp"
                  name="whatsapp"
                  type="tel"
                  inputMode="numeric"
                  maxLength={14}
                  value={whatsapp}
                  onChange={(e) => handleWhatsappChange(e.target.value)}
                  placeholder="WhatsApp number"
                  aria-invalid={Boolean(errors.whatsapp)}
                  aria-describedby={
                    errors.whatsapp ? 'err-whatsapp' : undefined
                  }
                  className={`h-12 w-full rounded-[7px] border bg-[#FFFDF9] px-4 text-[14px] text-[#33251F] placeholder:text-[#8E7B6D] tabular-nums transition-colors focus:border-[#8B1114] focus:ring-2 focus:ring-[#D9B46C]/50 focus:outline-none ${
                    errors.whatsapp
                      ? 'border-[#A61919] bg-[#FFF7F6]'
                      : 'border-[#DEC9A8]'
                  }`}
                />
                <label
                  htmlFor="reg-same-mobile"
                  className="mt-2 inline-flex cursor-pointer items-center gap-2 text-[12px] font-medium text-[#5A4439] select-none transition-colors hover:text-[#780B0D]"
                >
                  <input
                    id="reg-same-mobile"
                    type="checkbox"
                    checked={sameAsMobile}
                    onChange={(e) =>
                      handleSameAsMobileToggle(e.target.checked)
                    }
                    className="h-3.5 w-3.5 rounded-[7px] border-[#B99661] accent-[#8B1114] focus:ring-[#D9B46C]"
                  />
                  <span>Same as mobile number</span>
                </label>
                {errors.whatsapp && (
                  <p
                    id="err-whatsapp"
                    className="mt-1.5 flex items-center gap-1 text-[11.5px] font-medium text-[#A61919]"
                  >
                    <AlertCircle
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{errors.whatsapp}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Honest Feedback Banner for Errors or Unconfigured Backend */}
            {submission.status === 'unconfigured' && (
              <div
                role="alert"
                className="rounded-[7px] border border-[#C6933E]/60 bg-[#FDF3DC] p-3.5 text-left text-[12.5px] leading-relaxed text-[#4D3016]"
              >
                <div className="flex items-start gap-2.5">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#8B1114]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#780B0D]">
                      Backend Registration Storage Required
                    </p>
                    <p className="mt-0.5">{submission.message}</p>
                    {submission.missingIntegration && (
                      <p className="mt-1 text-[11.5px] text-[#6B4A2B]">
                        Configure{' '}
                        <code className="rounded-[7px] bg-[#F2DFB8] px-1.5 py-0.5 font-mono text-[11px] text-[#780B0D]">
                          {submission.missingIntegration}
                        </code>{' '}
                        in server environment variables to activate live pass
                        issuance.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {submission.status === 'error' && submission.message && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-[7px] border border-[#A61919]/40 bg-[#FDECEC] p-3 text-[12.5px] font-medium text-[#780B0D]"
              >
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#A61919]"
                  aria-hidden="true"
                />
                <span>{submission.message}</span>
              </div>
            )}

            {/* Full-Width Deep Red CTA Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="group flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[7px] bg-[#7D0E12] px-6 py-3 text-[13.5px] font-bold tracking-[0.12em] text-[#FFF4DF] uppercase shadow-[0_6px_16px_rgba(120,11,13,0.34)] transition-all duration-200 hover:bg-[#66090C] hover:shadow-[0_8px_20px_rgba(120,11,13,0.44)] active:scale-[0.99] focus-visible:ring-2 focus-visible:ring-[#D9B46C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF4DF] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-75"
            >
              {isSubmitting ? (
                <>
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    aria-hidden="true"
                  />
                  <span>VERIFYING RESERVATION...</span>
                </>
              ) : (
                <>
                  <span>CONFIRM RESERVATION</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </>
              )}
            </button>
          </form>
        )}

        {/* Below-Button Reassurance Details */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[10.5px] font-medium text-[#5A4439] sm:gap-x-5 sm:text-[11.5px]">
          <span className="inline-flex shrink-0 items-center gap-1 sm:gap-1.5">
            <ShieldCheck
              className="h-3.5 w-3.5 shrink-0 text-[#8B1114]"
              aria-hidden="true"
            />
            <span>Free Pass Confirmation</span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 tabular-nums sm:gap-1.5">
            <Calendar
              className="h-3.5 w-3.5 shrink-0 text-[#8B1114]"
              aria-hidden="true"
            />
            <span>12th – 31st Dec 2026</span>
          </span>
        </div>

        {/* Configurable Privacy Notice */}
        <div className="mt-2.5 text-center">
          <button
            type="button"
            onClick={() => setShowPrivacyDetails((prev) => !prev)}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#7A6151] underline decoration-[#D9B46C] underline-offset-2 transition-colors hover:text-[#780B0D] focus-visible:ring-2 focus-visible:ring-[#D9B46C] focus-visible:outline-none"
          >
            <span>
              {showPrivacyDetails
                ? 'Hide data privacy notice'
                : 'How your contact details are used'}
            </span>
          </button>
          {showPrivacyDetails && (
            <p className="mx-auto mt-1.5 max-w-[440px] rounded-[7px] border border-[#E6D0AB] bg-[#FBF0DA] px-3 py-2 text-[11px] leading-relaxed text-[#5A4439]">
              {EVENT_CONFIG.privacyNotice} Queries:{' '}
              <span className="font-semibold text-[#780B0D]">
                {EVENT_CONFIG.privacyContactEmail}
              </span>
              .
            </p>
          )}
        </div>
      </div>

      {/* Transparent Santa in a Festive Snowy Doorway seamlessly merged into the parchment card bottom */}
      <div className="relative z-10 mt-auto w-full px-3 pt-1 pb-3 sm:px-5 sm:pb-3.5">
        <Image
          src="/assets/campaign/Santa in a Festive Snowy Doorway.png"
          alt="Santa Claus waving warmly inside a snow-dusted wooden doorway flanked by snow-covered Christmas trees and wrapped gifts"
          width={1774}
          height={887}
          sizes="(max-width: 1024px) 100vw, 580px"
          referrerPolicy="no-referrer"
          className="mx-auto block h-auto w-full object-contain select-none"
        />
      </div>
    </motion.section>
  );
}
