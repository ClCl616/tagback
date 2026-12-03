import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Radio, Server, Tag, ArrowRight } from 'lucide-react';
import { getKioskPlatform } from './platform';
import {
  probeServerConnection,
  subscribeServerConnection,
  type ServerConnection,
} from '../shared/kioskHttp';
import type { ReaderStatus } from '../shared/nfc';

/** Mounted only inside the authenticated administrator shell. Scan tests never write. */
export function KioskSystem() {
  const platform = useMemo(getKioskPlatform, []);
  const [server, setServer] = useState<ServerConnection>('unknown');
  const [reader, setReader] = useState<ReaderStatus>('connecting');
  const [testing, setTesting] = useState(false);
  const [read, setRead] = useState(false);
  const [probing, setProbing] = useState(false);
  useEffect(() => subscribeServerConnection(setServer), []);
  useEffect(() => {
    void probeServerConnection();
  }, []);
  useEffect(
    () =>
      platform.reader.subscribe(
        () => {
          if (testing) {
            setRead(true);
            setTesting(false);
          }
        },
        { onStatus: setReader },
      ),
    [platform, testing],
  );
  return (
    <main className="eco-system">
      <h1>시스템 관리</h1>
      <div className="eco-system-grid">
        <section>
          <Server aria-hidden="true" />
          <div>
            <h2>서버 연결</h2>
            <p role="status">
              {server === 'connected'
                ? '연결됨'
                : server === 'disconnected'
                  ? '연결 실패'
                  : '확인 중'}
            </p>
          </div>
          <button
            disabled={probing}
            onClick={async () => {
              setProbing(true);
              await probeServerConnection();
              setProbing(false);
            }}
          >
            연결 확인
          </button>
        </section>
        <section>
          <Radio aria-hidden="true" />
          <div>
            <h2>NFC 리더기</h2>
            <p role="status">
              {reader === 'connected'
                ? '연결됨'
                : reader === 'disconnected'
                  ? '연결 끊김'
                  : '연결 중'}
            </p>
            {testing && <p>태그를 리더기에 가까이 대주세요.</p>}
            {read && <p role="status">태그 인식 완료</p>}
          </div>
          <button
            disabled={reader !== 'connected'}
            onClick={() => {
              setRead(false);
              setTesting((v) => !v);
            }}
          >
            {testing ? '테스트 취소' : '인식 테스트'}
          </button>
        </section>
      </div>
      <section className="eco-system-tags">
        <Tag aria-hidden="true" />
        <h2>NFC 태그 등록</h2>
        <Link className="primary" to="/admin/tags">
          태그 등록 <ArrowRight />
        </Link>
      </section>
    </main>
  );
}
