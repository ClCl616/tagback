import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import qr from '../assets/refined-eco/mobile-access-qr.svg';

export const MOBILE_URL = 'https://m.tagback.chiro1.cloud';
export const GUIDE_UNTIL = 'tagback.mobileGuide.until';
export const GUIDE_SEEN = 'tagback.mobileGuide.seen';
let seenInMemory = false;
export function shouldShowGuide(now = Date.now()) {
  try {
    if (seenInMemory) return false;
    const until = Number(localStorage.getItem(GUIDE_UNTIL));
    if (until > now) return false;
    if (until > 0) {
      localStorage.removeItem(GUIDE_UNTIL);
      sessionStorage.removeItem(GUIDE_SEEN);
      return true;
    }
    return sessionStorage.getItem(GUIDE_SEEN) !== '1';
  } catch {
    return !seenInMemory;
  }
}
export function MobileGuide() {
  const [open, setOpen] = useState(shouldShowGuide);
  const [checkedAt, setCheckedAt] = useState<number>();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  function close() {
    seenInMemory = true;
    try {
      sessionStorage.setItem(GUIDE_SEEN, '1');
      if (checkedAt !== undefined)
        localStorage.setItem(GUIDE_UNTIL, String(checkedAt + 7 * 86400000));
    } catch {
      /* Storage may be unavailable; dismissal still works for this visit. */
    }
    setOpen(false);
  }
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.current?.showModal();
    return () => {
      dialog.current?.close();
      document.body.style.overflow = overflow;
      (previous?.isConnected && previous !== document.body ? previous : trigger.current)?.focus({
        preventScroll: true,
      });
    };
  }, [open]);
  return (
    <>
      <button
        className="secondary"
        ref={trigger}
        onClick={() => {
          setCheckedAt(undefined);
          setOpen(true);
        }}
      >
        모바일 이용 안내
      </button>
      {open && (
        <dialog
          ref={dialog}
          className="eco-access-dialog"
          aria-labelledby="mobile-guide-title"
          onKeyDown={(e) => {
            if (e.key !== 'Tab') return;
            const controls = Array.from(
              e.currentTarget.querySelectorAll<HTMLElement>('button, a[href], input'),
            );
            const first = controls[0],
              last = controls[controls.length - 1];
            if (e.shiftKey && document.activeElement === first) {
              e.preventDefault();
              last?.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
              e.preventDefault();
              first?.focus();
            }
          }}
          onCancel={(e) => {
            e.preventDefault();
            close();
          }}
        >
          <header>
            <h2 id="mobile-guide-title">모바일 이용 안내</h2>
            <button aria-label="닫기" onClick={close}>
              <X aria-hidden="true" />
            </button>
          </header>
          <p>로그인 및 이용 코드 발급은 모바일에서 가능합니다.</p>
          <img src={qr} width="232" height="232" alt="모바일 접속 QR코드" />
          <a href={MOBILE_URL}>{MOBILE_URL}</a>
          <label>
            <input
              type="checkbox"
              checked={checkedAt !== undefined}
              onChange={(e) => setCheckedAt(e.target.checked ? Date.now() : undefined)}
            />
            일주일간 보지 않기
          </label>
          <button className="primary" onClick={close}>
            확인
          </button>
        </dialog>
      )}
    </>
  );
}
