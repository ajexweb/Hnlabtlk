'use client';

import { useState, useSyncExternalStore } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Check,
  MessageCircle,
  RotateCcw,
  Home,
  Building2,
} from 'lucide-react';
import {
  DIAGNOSTIC_TESTS,
  TIME_SLOTS,
  buildWhatsAppBookingUrl,
} from '@/lib/lab-data';

type VisitType = 'Lab Visit' | 'Home Collection';

const CUSTOM_TEST_OPTION = 'Other / Doctor Prescription';

function getTodayIso(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

const emptySubscribe = () => () => {};

interface BookingSummary {
  patientName: string;
  phone: string;
  testName: string;
  date: string;
  timeSlot: string;
  visitType: VisitType;
  notes: string;
  whatsappUrl: string;
}

interface FormErrors {
  patientName?: string;
  phone?: string;
  testName?: string;
  customTest?: string;
  date?: string;
}

export function BookingForm() {
  const searchParams = useSearchParams();
  const initialTestParam = searchParams.get('test') || '';
  const todayIso = useSyncExternalStore(emptySubscribe, getTodayIso, () => '');

  const matchedInitial = initialTestParam
    ? DIAGNOSTIC_TESTS.find(
        (t) => t.name.toLowerCase() === initialTestParam.toLowerCase()
      )
    : undefined;
  const defaultTest = matchedInitial
    ? matchedInitial.name
    : initialTestParam
      ? CUSTOM_TEST_OPTION
      : DIAGNOSTIC_TESTS[0].name;
  const defaultCustom = matchedInitial ? '' : initialTestParam;

  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [testOverride, setTestOverride] = useState<{
    param: string;
    selected: string;
    custom: string;
  } | null>(null);
  const [dateOverride, setDateOverride] = useState<string | null>(null);
  const [timeSlot, setTimeSlot] = useState<string>(TIME_SLOTS[0]);
  const [visitType, setVisitType] = useState<VisitType>('Lab Visit');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmation, setConfirmation] = useState<BookingSummary | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedTest =
    testOverride && testOverride.param === initialTestParam
      ? testOverride.selected
      : defaultTest;
  const customTest =
    testOverride && testOverride.param === initialTestParam
      ? testOverride.custom
      : defaultCustom;
  const date = dateOverride ?? todayIso;
  const minDate = todayIso;

  const setSelectedTest = (next: string) =>
    setTestOverride({
      param: initialTestParam,
      selected: next,
      custom: next === CUSTOM_TEST_OPTION ? customTest : '',
    });

  const setCustomTest = (next: string) =>
    setTestOverride({
      param: initialTestParam,
      selected: selectedTest,
      custom: next,
    });

  const setDate = (next: string) => setDateOverride(next);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (patientName.trim().length < 2) {
      next.patientName = 'Please enter the patient’s full name.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    const validIndian =
      digitsOnly.length === 10 ||
      (digitsOnly.length === 12 && digitsOnly.startsWith('91'));
    if (!validIndian) {
      next.phone = 'Enter a valid 10-digit mobile number.';
    }
    if (!selectedTest) {
      next.testName = 'Please select a diagnostic test.';
    }
    if (selectedTest === CUSTOM_TEST_OPTION && customTest.trim().length < 2) {
      next.customTest = 'Please specify the test name or prescription details.';
    }
    if (!date) {
      next.date = 'Please choose a preferred date.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const finalTestName =
      selectedTest === CUSTOM_TEST_OPTION ? customTest.trim() : selectedTest;

    const summary: BookingSummary = {
      patientName: patientName.trim(),
      phone: phone.trim(),
      testName: finalTestName,
      date,
      timeSlot,
      visitType,
      notes: notes.trim(),
      whatsappUrl: buildWhatsAppBookingUrl({
        patientName: patientName.trim(),
        phone: phone.trim(),
        testName: finalTestName,
        date,
        timeSlot,
        visitType,
        notes: notes.trim(),
      }),
    };

    setConfirmation(summary);
    setCopied(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopySummary = async () => {
    if (!confirmation) return;
    const text = [
      `Hindustan Laboratory Booking`,
      `Patient: ${confirmation.patientName}`,
      `Phone: ${confirmation.phone}`,
      `Test: ${confirmation.testName}`,
      `Visit Type: ${confirmation.visitType}`,
      `Date: ${confirmation.date}`,
      `Time Slot: ${confirmation.timeSlot}`,
      confirmation.notes ? `Notes: ${confirmation.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleBookAnother = () => {
    setConfirmation(null);
    setErrors({});
    setNotes('');
    setCopied(false);
  };

  if (confirmation) {
    return (
      <div className="glass-surface-strong rounded-2xl p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#4ADE80]/50 bg-[#DCFCE7] text-[#15803D]">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-2xl font-extrabold text-[#0B0D0C]">
              Booking details ready
            </h2>
            <p className="mt-1 text-sm text-[#4B5550]">
              Tap the button below to send this appointment directly to
              Hindustan Laboratory on WhatsApp for quick confirmation.
            </p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-black/10 bg-white p-5 text-sm sm:grid-cols-2">
          <div className="min-w-0">
            <dt className="text-xs font-medium text-[#6B7670]">Patient Name</dt>
            <dd className="mt-0.5 font-semibold text-[#0B0D0C]">
              {confirmation.patientName}
            </dd>
          </div>
          <div className="min-w-0">
            <dt className="text-xs font-medium text-[#6B7670]">Phone Number</dt>
            <dd className="mt-0.5 font-mono font-medium text-[#0B0D0C] tabular-nums">
              {confirmation.phone}
            </dd>
          </div>
          <div className="min-w-0 sm:col-span-2">
            <dt className="text-xs font-medium text-[#6B7670]">
              Diagnostic Test
            </dt>
            <dd className="mt-0.5 font-semibold text-[#0B0D0C]">
              {confirmation.testName}
            </dd>
          </div>
          <div className="min-w-0">
            <dt className="text-xs font-medium text-[#6B7670]">Visit Type</dt>
            <dd className="mt-0.5 font-medium text-[#0B0D0C]">
              {confirmation.visitType}
            </dd>
          </div>
          <div className="min-w-0">
            <dt className="text-xs font-medium text-[#6B7670]">
              Preferred Date &amp; Time
            </dt>
            <dd className="mt-0.5 font-medium text-[#0B0D0C] tabular-nums">
              {confirmation.date} · {confirmation.timeSlot}
            </dd>
          </div>
          {confirmation.notes && (
            <div className="min-w-0 sm:col-span-2">
              <dt className="text-xs font-medium text-[#6B7670]">Notes</dt>
              <dd className="mt-0.5 text-[#3F4944]">{confirmation.notes}</dd>
            </div>
          )}
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={confirmation.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sheen btn-sheen-mint inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#0B0D0C] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#141715]"
          >
            <MessageCircle className="h-4 w-4 text-[#86EFAC]" aria-hidden="true" />
            <span>Send on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-black/12 bg-white px-5 py-3 text-sm font-semibold text-[#0B0D0C] whitespace-nowrap transition-colors hover:bg-[#DCFCE7]/50"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy Summary</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleBookAnother}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-[#4B5550] whitespace-nowrap transition-colors hover:text-[#0B0D0C]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Edit or Book Another</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="glass-surface-strong rounded-2xl p-6 sm:p-8"
    >
      <div className="space-y-5">
        {/* Visit Type Segmented Control */}
        <div>
          <span className="block text-sm font-semibold text-[#0B0D0C]">
            Collection Option
          </span>
          <div
            role="group"
            aria-label="Choose collection option"
            className="mt-2 grid grid-cols-2 gap-2 rounded-xl border border-black/10 bg-[#F2F6F4] p-1"
          >
            {(['Lab Visit', 'Home Collection'] as VisitType[]).map((type) => {
              const active = visitType === type;
              const Icon = type === 'Lab Visit' ? Building2 : Home;
              return (
                <button
                  key={type}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setVisitType(type)}
                  className={`flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-3 text-xs font-semibold whitespace-nowrap transition-colors sm:text-sm ${
                    active
                      ? 'bg-[#0B0D0C] text-white shadow-sm'
                      : 'text-[#3F4944] hover:text-[#0B0D0C]'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      active ? 'text-[#86EFAC]' : 'text-[#4B5550]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{type}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Name & Phone */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="patient-name"
              className="block text-sm font-semibold text-[#0B0D0C]"
            >
              Patient Name
            </label>
            <input
              id="patient-name"
              type="text"
              autoComplete="name"
              value={patientName}
              onChange={(e) => {
                setPatientName(e.target.value);
                if (errors.patientName) {
                  setErrors((prev) => ({ ...prev, patientName: undefined }));
                }
              }}
              placeholder="e.g., Ramesh Kumar"
              aria-invalid={Boolean(errors.patientName)}
              className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-white px-4 text-sm text-[#0B0D0C] placeholder:text-[#6B7670] focus:outline-none focus:ring-2 ${
                errors.patientName
                  ? 'border-red-600 focus:border-red-600 focus:ring-red-200'
                  : 'border-black/12 focus:border-[#16A34A] focus:ring-[#86EFAC]/50'
              }`}
            />
            {errors.patientName && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.patientName}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="patient-phone"
              className="block text-sm font-semibold text-[#0B0D0C]"
            >
              Phone / WhatsApp Number
            </label>
            <input
              id="patient-phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) {
                  setErrors((prev) => ({ ...prev, phone: undefined }));
                }
              }}
              placeholder="e.g., 98765 43210"
              aria-invalid={Boolean(errors.phone)}
              className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-white px-4 font-mono text-sm text-[#0B0D0C] placeholder:font-sans placeholder:text-[#6B7670] tabular-nums focus:outline-none focus:ring-2 ${
                errors.phone
                  ? 'border-red-600 focus:border-red-600 focus:ring-red-200'
                  : 'border-black/12 focus:border-[#16A34A] focus:ring-[#86EFAC]/50'
              }`}
            />
            {errors.phone && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.phone}</span>
              </p>
            )}
          </div>
        </div>

        {/* Select Test */}
        <div>
          <label
            htmlFor="test-select"
            className="block text-sm font-semibold text-[#0B0D0C]"
          >
            Select Diagnostic Test
          </label>
          <select
            id="test-select"
            value={selectedTest}
            onChange={(e) => {
              setSelectedTest(e.target.value);
              if (errors.testName || errors.customTest) {
                setErrors((prev) => ({
                  ...prev,
                  testName: undefined,
                  customTest: undefined,
                }));
              }
            }}
            className="mt-1.5 min-h-[46px] w-full rounded-xl border border-black/12 bg-white px-4 text-sm text-[#0B0D0C] focus:border-[#16A34A] focus:outline-none focus:ring-2 focus:ring-[#86EFAC]/50"
          >
            {DIAGNOSTIC_TESTS.map((test) => (
              <option key={test.id} value={test.name}>
                {test.name} ({test.category})
              </option>
            ))}
            <option value={CUSTOM_TEST_OPTION}>{CUSTOM_TEST_OPTION}</option>
          </select>
        </div>

        {selectedTest === CUSTOM_TEST_OPTION && (
          <div>
            <label
              htmlFor="custom-test"
              className="block text-sm font-semibold text-[#0B0D0C]"
            >
              Specify Test or Prescription Details
            </label>
            <input
              id="custom-test"
              type="text"
              value={customTest}
              onChange={(e) => {
                setCustomTest(e.target.value);
                if (errors.customTest) {
                  setErrors((prev) => ({ ...prev, customTest: undefined }));
                }
              }}
              placeholder="e.g., Full body checkup or doctor-prescribed panel"
              className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-white px-4 text-sm text-[#0B0D0C] placeholder:text-[#6B7670] focus:outline-none focus:ring-2 ${
                errors.customTest
                  ? 'border-red-600 focus:border-red-600 focus:ring-red-200'
                  : 'border-black/12 focus:border-[#16A34A] focus:ring-[#86EFAC]/50'
              }`}
            />
            {errors.customTest && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.customTest}</span>
              </p>
            )}
          </div>
        )}

        {/* Date & Time Slot */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="preferred-date"
              className="block text-sm font-semibold text-[#0B0D0C]"
            >
              Preferred Date
            </label>
            <input
              id="preferred-date"
              type="date"
              min={minDate || undefined}
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                if (errors.date) {
                  setErrors((prev) => ({ ...prev, date: undefined }));
                }
              }}
              className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-white px-4 text-sm text-[#0B0D0C] tabular-nums focus:outline-none focus:ring-2 ${
                errors.date
                  ? 'border-red-600 focus:border-red-600 focus:ring-red-200'
                  : 'border-black/12 focus:border-[#16A34A] focus:ring-[#86EFAC]/50'
              }`}
            />
            {errors.date && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.date}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="preferred-time"
              className="block text-sm font-semibold text-[#0B0D0C]"
            >
              Preferred Time Slot
            </label>
            <select
              id="preferred-time"
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value)}
              className="mt-1.5 min-h-[46px] w-full rounded-xl border border-black/12 bg-white px-4 text-sm text-[#0B0D0C] focus:border-[#16A34A] focus:outline-none focus:ring-2 focus:ring-[#86EFAC]/50"
            >
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Notes / Address for Home Collection */}
        <div>
          <label
            htmlFor="booking-notes"
            className="block text-sm font-semibold text-[#0B0D0C]"
          >
            {visitType === 'Home Collection'
              ? 'Home Address / Landmark (Optional)'
              : 'Additional Notes (Optional)'}
          </label>
          <textarea
            id="booking-notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={
              visitType === 'Home Collection'
                ? 'Ward number, nearby landmark, or village name'
                : 'Fasting status, age, or any special assistance needed'
            }
            className="mt-1.5 w-full rounded-xl border border-black/12 bg-white px-4 py-3 text-sm text-[#0B0D0C] placeholder:text-[#6B7670] focus:border-[#16A34A] focus:outline-none focus:ring-2 focus:ring-[#86EFAC]/50"
          />
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="btn-sheen btn-sheen-mint inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#0B0D0C] px-6 py-3 text-sm font-semibold text-white transition-transform duration-150 hover:bg-[#141715] active:scale-[0.99] sm:w-auto"
          >
            <MessageCircle className="h-4 w-4 text-[#86EFAC]" aria-hidden="true" />
            <span>Continue to WhatsApp Booking</span>
          </button>
          <p className="mt-3 text-xs text-[#4B5550]">
            No online prepayment required. Your booking details open directly on
            WhatsApp for confirmation with our lab desk.
          </p>
        </div>
      </div>
    </form>
  );
}
