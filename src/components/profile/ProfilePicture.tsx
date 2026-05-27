"use client";

import { useCallback, useState } from "react";

type ProfilePictureProps = {
  /** URL รูปโปรไฟล์ */
  src: string | null | undefined;
  alt?: string;
  /** ความกว้าง/สูงเป็นพิกเซล (square) — default 40 */
  size?: number;
  className?: string;
};

/**
 * แสดงรูปโปรไฟล์จาก URL — รองรับลิงก์ภายนอกโดยไม่ต้องตั้ง `images.remotePatterns`
 *
 * @example
 * ```tsx
 * <ProfilePicture src={user.imageUrl} alt={user.name} size={48} />
 * ```
 */
export function ProfilePicture({
  src,
  alt = "รูปโปรไฟล์",
  size = 40,
  className = "",
}: ProfilePictureProps) {
  const [failed, setFailed] = useState(false);

  const onError = useCallback(() => {
    setFailed(true);
  }, []);

  const trimmed = src?.trim();
  const showImage = Boolean(trimmed) && !failed;

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-200 ring-2 ring-white ring-offset-0 ${className}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label={alt}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element -- รับ URL ภายนอกได้โดยไม่ผูก remotePatterns
        <img
          src={trimmed}
          alt={alt}
          width={size}
          height={size}
          className="h-full w-full object-cover"
          onError={onError}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
        />
      ) : (
        <PlaceholderGlyph size={size} />
      )}
    </span>
  );
}

function PlaceholderGlyph({ size }: { size: number }) {
  const s = Math.round(size * 0.45);
  return (
    <svg
      className="text-slate-400"
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
    </svg>
  );
}
