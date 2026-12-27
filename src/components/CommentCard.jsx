import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { quotesData } from '../data/quotes.js';
import { getQuoteForDate } from '../utils/planner.js';

export default function CommentCard({ activeDateKey }) {
  const dailyQuote = getQuoteForDate(activeDateKey);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    setOffset(0);
  }, [activeDateKey]);

  const baseIdx = quotesData.findIndex((q) => q.id === dailyQuote.id);
  const shownIdx = (((baseIdx + offset) % quotesData.length) + quotesData.length) % quotesData.length;
  const shownQuote = quotesData[shownIdx];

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
