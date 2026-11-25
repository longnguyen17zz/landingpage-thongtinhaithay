import { useRef, useState } from 'react';
import { consultation } from '../content/siteContent';
import { track } from '../lib/analytics';

type FormState = 'idle' | 'loading' | 'success' | 'error';

const PHONE_RE = /^(0|\+84)\d{9,10}$/;

// NEED OWNER CONFIRMATION — no lead-capture endpoint/CRM has been supplied
// or found in this repository. Set VITE_CONSULTATION_ENDPOINT to enable
// real submission; until then the form clearly reports that it cannot send.
const ENDPOINT = import.meta.env.VITE_CONSULTATION_ENDPOINT as string | undefined;

export function ConsultationForm() {
  const [state, setState] = useState<FormState>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const startedRef = useRef(false);

  function handleFocus() {
    if (!startedRef.current) {
      startedRef.current = true;
      track('form_start');
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const phone = String(data.get('phone') || '').trim();

    const errors: Record<string, string> = {};
    if (!name) errors.name = 'Vui lòng nhập họ và tên.';
    if (!phone) {
      errors.phone = 'Vui lòng nhập số điện thoại.';
    } else if (!PHONE_RE.test(phone)) {
      errors.phone = 'Số điện thoại không hợp lệ (VD: 0912345678).';
    }

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    if (!ENDPOINT) {
      setState('error');
      setErrorMsg(
        'Hệ thống chưa được kết nối CRM/endpoint tiếp nhận đăng ký tư vấn. NEED OWNER CONFIRMATION — vui lòng cung cấp endpoint trước khi ra mắt.',
      );
      track('form_submit_error', { reason: 'no_endpoint' });
      return;
    }

    setState('loading');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(data.entries())),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setState('success');
      track('form_submit_success');
    } catch {
      setState('error');
      setErrorMsg('Gửi thông tin thất bại. Vui lòng thử lại hoặc liên hệ trực tiếp.');
      track('form_submit_error', { reason: 'network' });
    }
  }

  if (state === 'success') {
    return (
      <div
        role="status"
        className="rounded-card bg-white p-6 text-center shadow-card"
      >
        <p className="text-lg font-bold text-navy">Cảm ơn bạn đã đăng ký tư vấn!</p>
        <p className="mt-2 text-sm text-ink/70">
          PPS đã nhận được thông tin của bạn và sẽ liên hệ trao đổi về mục tiêu và hướng học phù
          hợp.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-4 rounded-card bg-white p-6 shadow-card sm:p-8"
    >
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-bold text-navy">
          Họ và tên <span className="text-pps-red">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          onFocus={handleFocus}
          aria-invalid={Boolean(fieldErrors.name)}
          aria-describedby={fieldErrors.name ? 'name-error' : undefined}
          className="w-full rounded-lg border border-navy/20 px-4 py-2.5 text-sm focus:border-pps-red"
        />
        {fieldErrors.name && (
          <p id="name-error" className="mt-1 text-xs font-semibold text-pps-red">
            {fieldErrors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="phone" className="mb-1 block text-sm font-bold text-navy">
          Số điện thoại <span className="text-pps-red">*</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          inputMode="tel"
          onFocus={handleFocus}
          aria-invalid={Boolean(fieldErrors.phone)}
          aria-describedby={fieldErrors.phone ? 'phone-error' : undefined}
          className="w-full rounded-lg border border-navy/20 px-4 py-2.5 text-sm focus:border-pps-red"
        />
        {fieldErrors.phone && (
          <p id="phone-error" className="mt-1 text-xs font-semibold text-pps-red">
            {fieldErrors.phone}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="goal" className="mb-1 block text-sm font-bold text-navy">
          Mục tiêu
        </label>
        <select
          id="goal"
          name="goal"
          onFocus={handleFocus}
          className="w-full rounded-lg border border-navy/20 px-4 py-2.5 text-sm focus:border-pps-red"
        >
          <option value="">Chọn mục tiêu (không bắt buộc)</option>
          {consultation.goals.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="level" className="mb-1 block text-sm font-bold text-navy">
          Trình độ hiện tại / band mục tiêu
        </label>
        <input
          id="level"
          name="level"
          type="text"
          onFocus={handleFocus}
          placeholder="VD: Mất gốc, hoặc mục tiêu 6.5"
          className="w-full rounded-lg border border-navy/20 px-4 py-2.5 text-sm focus:border-pps-red"
        />
      </div>

      {state === 'error' && (
        <p role="alert" className="text-sm font-semibold text-pps-red">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={state === 'loading'}
        className="mt-2 rounded-pill bg-pps-red px-6 py-3 text-sm font-extrabold text-white hover:brightness-95 disabled:opacity-60"
      >
        {state === 'loading' ? 'Đang gửi…' : consultation.submitLabel}
      </button>

      <p className="text-xs text-ink/50">{consultation.privacyNote}</p>
    </form>
  );
}
