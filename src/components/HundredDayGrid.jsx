import React, { useState } from 'react';
import { Check, Trophy } from 'lucide-react';
import { quotesData } from '../data/quotes.js';

export default function HundredDayGrid({ checkedDays, onToggleDay, quotes }) {
  const quoteList = Array.isArray(quotes) && quotes.length > 0 ? quotes : quotesData;
  const [selectedNum, setSelectedNum] = useState(null);
  const checkedSet = new Set(checkedDays || []);
  const count = checkedSet.size;
  const pct = Math.round((count / 100) * 100);

  const previewQuote =
    selectedNum !== null
      ? quoteList[(selectedNum - 1) % quoteList.length]
      : quoteList[Math.min(count, quoteList.length - 1)];

  return (
    <section className="card hundred-card" aria-label="100일 체크표">
      <div className="card-header">
        <div className="card-title-group">
          <Trophy size={17} style={{ color: 'var(--accent-text)' }} />
          <span className="section-label">100일 체크표</span>
        </div>
        <span className="tabular" style={{ fontWeight: 800, fontSize: 15, color: 'var(--accent-text)' }}>
          {count} / 100
        </span>
      </div>

      <p className="section-sub" style={{ margin: '0 0 8px' }}>
        명언을 읽고 오늘의 공부를 마쳤다면, 번호 칸을 클릭해 체크하세요. 빈칸이 줄어드는 모습이 또 하나의 동기가 됩니다.
      </p>

      <div className="hundred-progress-bar">
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
        <div className="progress-meta" style={{ marginTop: 4 }}>
          <span>
            달성률 <strong>{pct}%</strong>
          </span>
          <span>{count === 100 ? '100일 완주를 축하합니다!' : `완주까지 ${100 - count}일 남음`}</span>
        </div>
      </div>

      <div className="hundred-grid">
        {Array.from({ length: 100 }, (_, i) => i + 1).map((num) => {
          const isChecked = checkedSet.has(num);
          const q = quotesData[num - 1];
          return (
            <button
              key={num}
              type="button"
              className={`day-box ${isChecked ? 'checked' : ''}`}
              onClick={() => {
                onToggleDay(num);
                setSelectedNum(num);
              }}
              onMouseEnter={() => setSelectedNum(num)}
              title={q ? `${q.no} ${q.text} - ${q.author}` : `${num}일차`}
              aria-label={`${num}일차 ${isChecked ? '완료됨' : '미완료'}`}
            >
              {isChecked && <Check size={11} strokeWidth={3} className="check-mark" />}
              <span>{num}</span>
            </button>
          );
        })}
      </div>

      {previewQuote && (
        <div className="hundred-quote-preview">
          <span>
            <strong style={{ color: 'var(--accent-text)', marginRight: 8 }}>{previewQuote.no}</strong>
            “{previewQuote.text}”
          </span>
          <span className="section-sub" style={{ fontWeight: 600 }}>
            - {previewQuote.author}
          </span>
        </div>
      )}
    </section>
  );
}
