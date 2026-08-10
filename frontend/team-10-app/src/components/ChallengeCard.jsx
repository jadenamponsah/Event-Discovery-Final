// ChallengeCard.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Description:
//  Shows challenge cards with progress information and calculations to get the progress percentage
//  Uses variables such as totalRequired and totalCompleted to calculate progress and goal

// PROPS: challenge (object containing challenge details).
// Behaviors:
//  -Calculates 'totalRequired' and 'totalCompleted' by using the .reduce() method... 
//   to iterate through the requirements array within a single challenge object.
//  -Utilizes a progress-bar-fill that will fill up to a certain percentage based the following equation: 
//   totalCompleted/totalRequired.
//  -Calculates progress percentage using: (totalCompleted / totalRequired) * 100
// ─────────────────────────────────────────────────────────────────────────────

import React from 'react';

export function ChallengeCard({ challenge }) {
    //Sums up the target goals amongst all sub-tasks (Sports, Arts, Academic, etc.)
    //How .reduce works: the function iterates through 
    // the requirements array inside a single challenge object inside the chalData array.
    const totalRequired = challenge.requirements.reduce((sum, req) => sum + req.required, 0);
    //Sums up the number of tasks the user has completed amongst all sub-tasks
    const totalCompleted = challenge.requirements.reduce((sum, req) => sum + req.current, 0);
    //Calculates the progress percentage of events the user has completed
    //Utilizes the .min() method to ensure the percentage does not exceed 100
    const progressPercent = Math.min(100, (totalCompleted / totalRequired) * 100);

    //Layout for card size to ensure visibility to users
    return (
    <div className="challenge-card">
      <div className="card-top" style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <span className="points-badge">+{challenge.points} pts</span>
      </div>
    {/* Anatomy of the card */}
      <div className="card-body">
        <h3>{challenge.title}</h3>
        <p>{challenge.description}</p>
      </div>


      <div className="card-footer">
        {/* Displays Progress Bar and Completion Text */}
        <div className="progress-bar-bg">
          <div 
            className="progress-bar-fill" 
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <span className="progress-text">{totalCompleted}/{totalRequired}</span>
      </div>
    </div>
  );
}

            
