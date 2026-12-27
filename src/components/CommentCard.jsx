import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { quotesData } from '../data/quotes.js';
import { parseDateKey } from '../utils/planner.js';

export default function CommentCard({ activeDateKey, quotes }) {
  const list = Array.isArray(quotes) && quotes.length > 0 ? quotes : quotesData;
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    setOffset(0);
  }, [activeDateKey]);

  const dt = parseDateKey(activeDateKey);
  const epochDay = Math.floor(Date.UTC(dt.getFullYear(), dt.getMonth(), dt.getDate()) / 86400000);
  const anchor = Math.floor(Date.UTC(2026, 11, 26) / 86400000);
  const shownIdx = (((epochDay - anchor + offset) % list.length) + list.length) % list.length;
  const shownQuote = list[shownIdx] || quotesData[0];

  return (
    <section className="card quote-strip" aria-label="오늘의 명언">
      <div className="quote-strip-main">
        <span className="quote-no">{shownQuote.no}</span>
        <p className="quote-strip-text">
          “{shownQuote.text}”
          <span className="quote-strip-author"> - {shownQuote.author}</span>
        </p>
      </div>
      <div className="quote-strip-nav">
        <button
          type="button"
          className="icon-btn"
          aria-label="이전 명언 보기"
          onClick={() => setOffset((o) => o - 1)}
          style={{ width: 24, height: 24 }}
        >
          <ChevronLeft size={13} />
        </button>
        <button
          type="button"
          className="icon-btn"
          aria-label="다음 명언 보기"
          onClick={() => setOffset((o) => o + 1)}
          style={{ width: 24, height: 24 }}
        >
          <ChevronRight size={13} />
        </button>
      </div>
    </section>
  );
}
