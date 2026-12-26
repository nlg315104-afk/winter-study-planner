import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { quotesData } from '../data/quotes.js';
import { getQuoteForDate } from '../utils/planner.js';

export default function CommentCard({ activeDateKey, memo, onChangeMemo }) {
  const dailyQuote = getQuoteForDate(activeDateKey);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    setOffset(0);
  }, [activeDateKey]);

  const baseIdx = quotesData.findIndex((q) => q.id === dailyQuote.id);
  const shownIdx = (((baseIdx + offset) % quotesData.length) + quotesData.length) % quotesData.length;
  const shownQuote = quotesData[shownIdx];

  return (
    <section className="card" aria-label="오늘의 명언과 한 줄 메모">
      <div className="card-header">
        <div className="card-title-group">
          <Quote size={15} style={{ color: 'var(--accent-text)' }} />
          <span className="section-label">COMMENT</span>
          <span className="section-sub">오늘의 명언</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <button
            type="button"
            className="icon-btn"
            aria-label="이전 명언 보기"
            onClick={() => setOffset((o) => o - 1)}
            style={{ width: 26, height: 26 }}
          >
            <ChevronLeft size={14} />
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label="다음 명언 보기"
            onClick={() => setOffset((o) => o + 1)}
            style={{ width: 26, height: 26 }}
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      <div className="quote-box">
        <div className="quote-meta">
          <span className="quote-no">{shownQuote.no}</span>
          <span className="quote-cat">{shownQuote.category}</span>
        </div>
        <p className="quote-text">“{shownQuote.text}”</p>
        <p className="quote-author">- {shownQuote.author}</p>
      </div>

      <label htmlFor="daily-memo-input" className="section-sub" style={{ display: 'block', marginBottom: 6, fontWeight: 600 }}>
        오늘의 한 줄 다짐 / 소감
      </label>
      <textarea
        id="daily-memo-input"
        className="memo-input"
        rows={2}
        value={memo}
        onChange={(e) => onChangeMemo(e.target.value)}
        placeholder="오늘 집중해서 끝내고 싶은 한 가지를 적어보세요..."
      />
    </section>
  );
}
