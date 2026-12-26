import React from 'react';
import { Gift, Check } from 'lucide-react';

export default function RewardsPanel({
  rewards,
  totalMinutes,
  onToggleReward,
  onChangeRewardLabel,
}) {
  return (
    <section className="card" aria-label="작은 보상 체크리스트">
      <div className="card-header">
        <div className="card-title-group">
          <Gift size={15} style={{ color: 'var(--accent-text)' }} />
          <span className="section-label">REWARDS</span>
          <span className="section-sub">작은 보상 체크리스트</span>
        </div>
      </div>

      <div className="reward-list">
        {rewards.map((reward) => {
          const unlocked = totalMinutes >= reward.targetMinutes;
          const hours = Math.round(reward.targetMinutes / 60);
          return (
            <div
              key={reward.id}
              className={`reward-item ${unlocked ? 'unlocked' : ''}`}
            >
              <button
                type="button"
                className={`todo-check ${reward.claimed || unlocked ? 'done' : ''}`}
                onClick={() => onToggleReward(reward.id)}
                aria-label={`${hours}시간 보상 체크`}
              >
                {(reward.claimed || unlocked) && <Check size={13} strokeWidth={3} />}
              </button>
              <span className="reward-hours">{hours}시간</span>
              <input
                type="text"
                className="reward-input"
                value={reward.label}
                onChange={(e) => onChangeRewardLabel(reward.id, e.target.value)}
                placeholder={`${hours}시간 달성 보상을 적어보세요`}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
