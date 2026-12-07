import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { request } from '../shared/http';
import { parseItem } from '../shared/catalogHttp';
import { adminApi } from '../admin/adminApi';
import { TagRegistration } from '../admin/TagRegistration';
import { Badge, Failure } from '../admin/AdminWeb';
import { ItemPicture } from '../shared/ItemPicture';
import type { Item } from '../shared/types';

/** Only existing item lookup and physical tag registration belong to the kiosk. */
export function KioskTags() {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(() => (window.innerHeight < 900 ? 2 : 4));
  useEffect(() => {
    const resize = () => {
      setPageSize(window.innerHeight < 900 ? 2 : 4);
      setPage(0);
    };
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);
  const [rows, setRows] = useState<Item[]>([]);
  const [pages, setPages] = useState(0);
  const [selected, setSelected] = useState('');
  const [item, setItem] = useState<Item>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<unknown>();
  const [detailError, setDetailError] = useState<unknown>();
  const [refresh, setRefresh] = useState(0);
  const [notice, setNotice] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    setBusy(true);
    setError(undefined);
    const timer = setTimeout(async () => {
      try {
        const result = await request(
          `/api/v1/admin/items?keyword=${encodeURIComponent(query.trim())}&page=${page}&size=${pageSize}`,
          'GET',
          undefined,
          controller.signal,
        );
        if (
          !Array.isArray(result.items) ||
          result.page !== page ||
          result.size !== pageSize ||
          !Number.isSafeInteger(result.totalElements) ||
          result.totalElements < 0 ||
          result.totalPages !== Math.ceil(result.totalElements / pageSize)
        )
          throw Error('조회 결과를 확인하지 못했습니다.');
        const next = result.items.map(parseItem);
        if (!controller.signal.aborted) {
          setRows(next);
          setPages(result.totalPages);
        }
      } catch (e) {
        if (!controller.signal.aborted) setError(e);
      } finally {
        if (!controller.signal.aborted) setBusy(false);
      }
    }, 250);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, page, pageSize, refresh]);
  useEffect(() => {
    let alive = true;
    setItem(undefined);
    setDetailError(undefined);
    if (selected)
      void adminApi
        .getItem(selected)
        .then((value) => {
          if (alive) setItem(value);
        })
        .catch((e) => {
          if (alive) setDetailError(e);
        });
    return () => {
      alive = false;
    };
  }, [selected, refresh]);
  return (
    <main className="admin-web ka-tags" data-tb-profile="kiosk">
      <Link className="eco-system-back" to="/admin">
        시스템 관리로
      </Link>
      <h1>{selected ? '태그 등록 물품 확인' : '태그 등록 대상 선택'}</h1>
      {notice && (
        <p className="aw-notice" role="status">
          {notice}
        </p>
      )}
      <div className="ka-tag-columns">
        {!selected && (
          <section className="aw-card">
            <label className="aw-search">
              물품 검색
              <input
                aria-label="물품 검색"
                placeholder="물품명 또는 현재 태그 검색"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(0);
                }}
              />
            </label>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setPage(0);
              }}
            >
              전체
            </button>
            {busy ? (
              <p role="status">물품을 조회하고 있습니다…</p>
            ) : error ? (
              <Failure error={error} retry={() => setRefresh((v) => v + 1)} />
            ) : rows.length ? (
              <div className="ka-tag-list">
                {rows.map((row) => (
                  <button
                    key={row.id}
                    className="aw-row-link"
                    aria-pressed={selected === row.id}
                    onClick={() => {
                      setSelected(row.id);
                      setNotice('');
                    }}
                  >
                    <strong>{row.name}</strong>
                    <span>#{row.id}</span>
                    <Badge value={row.status} />
                  </button>
                ))}
              </div>
            ) : (
              <p>검색 결과가 없습니다.</p>
            )}
            <div className="aw-pagination">
              <button disabled={busy || page === 0} onClick={() => setPage((v) => v - 1)}>
                이전
              </button>
              <span>
                {page + 1} / {Math.max(1, pages)}
              </span>
              <button disabled={busy || page + 1 >= pages} onClick={() => setPage((v) => v + 1)}>
                다음
              </button>
            </div>
          </section>
        )}
        {selected && (
          <section className="aw-card aw-detail" aria-label="물품 상세">
            <h2>물품 상세</h2>
            <button onClick={() => setSelected('')}>목록으로</button>
            {detailError ? (
              <Failure error={detailError} retry={() => setRefresh((v) => v + 1)} />
            ) : !item ? (
              <p role="status">물품 정보를 확인하고 있습니다…</p>
            ) : (
              <>
                <div className="aw-item-art">
                  <ItemPicture src={item.image} alt={item.name} />
                </div>
                <h3>{item.name}</h3>
                <Badge value={item.status} />
                <p>
                  물품 #{item.id} · 현재 태그 {item.tag || '없음'}
                </p>
                <TagRegistration
                  item={item}
                  saved={() => {
                    setNotice('태그 연결을 완료했습니다.');
                    setRefresh((v) => v + 1);
                  }}
                />
              </>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
