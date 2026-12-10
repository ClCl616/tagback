import { useState } from 'react';
import { Dialog, useOperation } from './AdminActions';
import { Failure } from './AdminWeb';
import { request } from '../shared/http';
import type { AdminRecord } from './adminQueries';
export function DeleteUser({
  user,
  active,
  saved,
}: {
  user: AdminRecord;
  active: boolean;
  saved: () => void;
}) {
  const [open, setOpen] = useState(false);
  const op = useOperation();
  return (
    <>
      <button className="aw-danger" disabled={active} onClick={() => setOpen(true)}>
        사용자 삭제
      </button>
      {active && <p className="aw-help">미반납 물품이 있어 삭제할 수 없습니다.</p>}
      {open && (
        <Dialog title="사용자 삭제 확인" close={() => setOpen(false)} busy={op.busy}>
          <p>
            {user.name} (ID {user.id}) 계정을 삭제할까요?
          </p>
          <p>
            로그인과 이용 코드 사용이 중지됩니다. 대여·반납 이력은 보존되며 같은 카카오 계정으로
            새로 가입할 수 있습니다.
          </p>
          <Failure error={op.error} />
          <div className="aw-actions">
            <button disabled={op.busy} onClick={() => setOpen(false)}>
              취소
            </button>
            <button
              className="aw-danger"
              disabled={op.busy}
              onClick={() =>
                void op.run(async () => {
                  await request('/api/v1/admin/users/' + user.id, 'DELETE');
                  if (op.alive.current) {
                    setOpen(false);
                    saved();
                  }
                })
              }
            >
              {op.busy ? '삭제 중…' : '삭제 확인'}
            </button>
          </div>
        </Dialog>
      )}
    </>
  );
}
