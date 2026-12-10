import { useEffect, useRef, useState } from 'react';
import { request } from '../shared/http';

// C03: decimal 2 MB input policy (2,000,000 bytes), shared by create/edit/detail.
export async function saveItemImage(id: string, file: File, type = false) {
  const data = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1]);
    reader.onerror = () => reject(new Error('이미지를 읽지 못했습니다. 다시 선택해 주세요.'));
    reader.readAsDataURL(file);
  });
  await request(`/api/v1/${type ? 'item-types' : 'items'}/${id}/image`, 'PUT', { data });
}

export function ImageSelection({
  label,
  file,
  onChange,
}: {
  label: string;
  file?: File;
  onChange: (file?: File) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState('');
  const [error, setError] = useState('');
  useEffect(() => {
    if (!file) {
      setPreview('');
      if (input.current) input.current.value = '';
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  return (
    <div className="aw-image-selection" data-dirty={!!file}>
      <label>
        {label}
        <input
          ref={input}
          type="file"
          accept="image/png,image/jpeg"
          onChange={(e) => {
            const next = e.target.files?.[0];
            setError('');
            if (
              next &&
              (!['image/png', 'image/jpeg'].includes(next.type) || next.size > 2_000_000)
            ) {
              setError('2 MB (2,000,000바이트) 이하의 PNG 또는 JPG 이미지를 선택해 주세요.');
              e.target.value = '';
              onChange(undefined);
            } else onChange(next);
          }}
        />
      </label>
      <small>PNG/JPG · 최대 2 MB (2,000,000바이트)</small>
      {file && preview && (
        <>
          <div className="aw-image-preview">
            <img src={preview} alt={`${label} 미리보기`} />
          </div>
          <button
            type="button"
            onClick={() => {
              onChange(undefined);
              setError('');
            }}
          >
            선택 취소
          </button>
        </>
      )}
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
