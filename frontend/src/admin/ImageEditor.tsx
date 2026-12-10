import { ItemPicture } from '../shared/ItemPicture';
import { useState } from 'react';
import { request } from '../shared/http';
import type { Item } from '../shared/types';
import { ImageSelection, saveItemImage } from './ImageSelection';
import { useOperation } from './AdminActions';
import { Failure } from './AdminWeb';

export function ImageEditor({ item, saved }: { item: Item; saved: () => void }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<{ file: File; type: boolean }>();
  const [removing, setRemoving] = useState<'item' | 'type'>();
  const op = useOperation();
  return (
    <div className="aw-image-area" data-dirty={!!draft || !!removing}>
      <div className="aw-item-art">
        <ItemPicture src={item.image} alt={item.label} />
      </div>
      <button type="button" aria-expanded={open} disabled={op.busy} onClick={() => setOpen(!open)}>
        이미지 관리
      </button>
      {open && (
        <fieldset disabled={op.busy} className="aw-image-editor">
          <legend className="sr-only">물품 이미지</legend>
          <p>개별 이미지가 없으면 종류 대표 이미지를 표시합니다. 최대 2048 × 2048px</p>
          {[false, true].map((type) => (
            <ImageSelection
              key={String(type)}
              label={type ? '종류 대표 이미지' : '개별 이미지'}
              file={draft?.type === type ? draft.file : undefined}
              onChange={(file) => {
                setDraft(file ? { file, type } : undefined);
                setRemoving(undefined);
              }}
            />
          ))}
          {draft && (
            <button
              type="button"
              className="aw-primary"
              onClick={() =>
                void op.run(async () => {
                  await saveItemImage(draft.type ? item.kindId : item.id, draft.file, draft.type);
                  if (op.alive.current) {
                    setDraft(undefined);
                    saved();
                  }
                })
              }
            >
              {op.busy ? '저장 중…' : '이미지 저장'}
            </button>
          )}
          <div className="aw-actions">
            <button type="button" onClick={() => setRemoving('item')}>
              개별 이미지 제거
            </button>
            <button type="button" onClick={() => setRemoving('type')}>
              종류 대표 이미지 제거
            </button>
          </div>
          {removing && (
            <div className="aw-warning" role="group" aria-label="이미지 제거 확인">
              <p>
                {removing === 'type'
                  ? '같은 종류의 물품에 사용되는 대표 이미지를 제거합니다. 개별 이미지는 유지됩니다.'
                  : '개별 이미지를 제거하면 종류 대표 이미지가 표시됩니다.'}
              </p>
              <button type="button" onClick={() => setRemoving(undefined)}>
                취소
              </button>
              <button
                type="button"
                className="aw-danger"
                onClick={() =>
                  void op.run(async () => {
                    await request(
                      `/api/v1/${removing === 'type' ? 'item-types/' + item.kindId : 'items/' + item.id}/image`,
                      'DELETE',
                    );
                    if (op.alive.current) {
                      setRemoving(undefined);
                      saved();
                    }
                  })
                }
              >
                제거 확인
              </button>
            </div>
          )}
          <Failure error={op.error} />
        </fieldset>
      )}
    </div>
  );
}
