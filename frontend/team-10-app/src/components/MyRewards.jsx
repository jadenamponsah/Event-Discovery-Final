// MyRewards.jsx
// ─────────────────────────────────────────────────────────────────────────────

// Description:
//  The 'My Rewards' section under the challenges tab displays available rewards based on user points
//  Utilizes features such as locking and unlocking rewards based on point thresholds

// PROPS: userPoints - The total points the user has accumulated. Initial value is set to 0 and increments
//       onClaimReward - Function to handle reward claiming after user completes challenge

// Behavior:
//  Compares userPoints to each reward's required points threshold
//  Once isUnlocked is declared true, an interactive, claim arrow appears within the reward card
// ─────────────────────────────────────────────────────────────────────────────

import React from 'react';
import { rewardsData } from '../data/rewardsData';

export function MyRewards({ userPoints = 0, onClaimReward }) {
  return (
    <div className="rewards-section">
      <h2>My Rewards Events</h2>

      <div className="rewards-grid">
        {rewardsData.map((item) => {
          // Check if user has enough points to unlock this reward
          const isUnlocked = userPoints >= item.pointsRequired;

          return (
            <div 
              key={item.id} 
              className={`reward-card ${isUnlocked ? 'unlocked' : 'locked'}`}
              style={{ opacity: isUnlocked ? 1 : 0.6 }} /* Visual indicator for locked cards */
            >
              <span className="reward-points">+{item.pointsRequired} pts</span>

              <div className="reward-card-header">
                <div className="trophy-icon">{item.icon}</div>
                
                <div className="trophy-info">
                  <h3>{item.title}</h3>
                  <p className="completed-text">
                    {isUnlocked ? 'Unlocked!' : `Attain ${item.pointsRequired}+ points`}
                  </p>
                </div>

                {/* ONLY SHOW ARROW IF UNLOCKED */}
                {isUnlocked && (
                  <span 
                    className="right-arrow" 
                    //if a user clicks on a reward, they will see a message pop up that states
                    //how many points they have left and confirming the reward transaction to card
                    onClick={() => {
                        const remainingPoints = userPoints - item.pointsRequired;
                        alert(`This reward has been sent to your UConn OneCard! You have ${remainingPoints} points left.`);
                        if (onClaimReward) onClaimReward(item);
                    }}
                    style={{ cursor: 'pointer', fontSize: '1.5rem', color: '#6857FF' }}
                  >
                    →
                  </span>
                )}
              </div>

              <div className="reward-coupon-box">
                <span className="coupon-title">{item.rewardTitle}</span>
                <span className="coupon-expiry">{item.rewardExpiry}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}