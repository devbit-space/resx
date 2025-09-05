"use client";
import React, { useState } from "react";
import RadarChart from "react-svg-radar-chart";
import "react-svg-radar-chart/build/css/index.css";

import styles from "./styles.module.scss";

// Define the types for our data structures
interface ScoreData {
  "Condition and Quality": number;
  Internet: number;
  "Overall Management": number;
  "Environmental Impact": number;
  "Care and Support": number;
  "Value for Money": number;
  Bedroom: number;
}

interface MockData {
  wessexStudentLiving: {
    indexScore: number;
    scores: ScoreData;
  };
  kpis: {
    nps: number;
    csat: number;
  };
  recentResponses: {
    name: string;
    score: number;
    color: string;
  }[];
  aiInsights: {
    index: string;
    description: string;
    date: string;
  }[];
  recentExperiences: {
    type: string;
    url: string;
    text: string;
  }[];
}

const mockData: MockData = {
  wessexStudentLiving: {
    indexScore: 67.8,
    scores: {
      "Condition and Quality": 65.7,
      Internet: 76.0,
      "Overall Management": 72.3,
      "Environmental Impact": 88.1,
      "Care and Support": 79.6,
      "Value for Money": 83.3,
      Bedroom: 74.5,
    },
  },
  kpis: {
    nps: 23,
    csat: 21,
  },
  recentResponses: [
    { name: "Wessex Student", score: 80, color: "bg-indigo-500" },
    { name: "Tewksbury Living", score: 65, color: "bg-pink-500" },
    { name: "Lambert Hall", score: 95, color: "bg-indigo-500" },
    { name: "Barnet Students", score: 70, color: "bg-pink-500" },
    { name: "Abbeyfield Housing", score: 45, color: "bg-indigo-500" },
  ],
  aiInsights: [
    {
      index: "Index",
      description: "Your NPS score has improved dramatically in the past 24 hours. Review your recent responses.",
      date: "24/07/2025",
    },
    {
      index: "Reputation",
      description:
        "You have recently received 12 more Google reviews with mixed sentiment. Review now and take action.",
      date: "24/07/2025",
    },
    {
      index: "Experiences",
      description:
        "You have 5 new experiences to review. Students are talking about the availability of laundry and cleanliness in communal areas.",
      date: "22/07/2025",
    },
    {
      index: "Index",
      description: "Your Index score is lower than this time last year. Internet and Bedroom scores are the lowest.",
      date: "20/07/2025",
    },
  ],
  recentExperiences: [
    {
      type: "video",
      url: "https://placehold.co/300x200",
      text: "I don't believe the accommodation team really knows the full impact the lifts have on students. A lot of us have voice our concerns but nothing has been done to address them.",
    },
    {
      type: "video",
      url: "https://placehold.co/300x200",
      text: "If the lifts had been working I would have had a very different uni experience. I would have been out more and been able to have friends visit.",
    },
    {
      type: "video",
      url: "https://placehold.co/300x200",
      text: "This is another mock video experience for the user to see, showing a different type of content.",
    },
    {
      type: "video",
      url: "https://placehold.co/300x200",
      text: "Here is some more sample text to fill out the recent experiences section of the dashboard page.",
    },
  ],
};

// Score circle component
const ScoreCircle: React.FC<{ label: string; score: number }> = ({ label, score }) => (
  <div className={styles.scoreCircleContainer}>
    <div
      className={styles.scoreCircle}
      style={{
        background: `conic-gradient(#5A67D8 ${score * 3.6}deg, #E2E8F0 0deg)`,
      }}
    >
      <div className={styles.scoreCircleInner}>
        <span className={styles.scoreCircleValue}>{score}</span>
      </div>
    </div>
    <span className={styles.scoreCircleLabel}>{label}</span>
  </div>
);

// Progress bar component
const ProgressBar: React.FC<{
  label: string;
  score: number;
  color: string;
}> = ({ label, score, color }) => (
  <div className={styles.progressBarContainer}>
    <span className={styles.progressBarLabel}>{label}</span>
    <div className={styles.progressBarTrack}>
      <div className={`${styles.progressBarFill} ${color}`} style={{ width: `${score}%` }}></div>
    </div>
    <span className={styles.progressBarScore}>{score}</span>
  </div>
);

// AI insights component
const AIInsight: React.FC<{
  insight: { index: string; description: string; date: string };
}> = ({ insight }) => (
  <div className={styles.aiInsight}>
    <div className={styles.aiInsightContent}>
      <div className={styles.aiInsightIndex}>{insight.index}</div>
      <div className={styles.aiInsightDescription}>{insight.description}</div>
    </div>
    <div className={styles.aiInsightMeta}>
      <div className={styles.aiInsightDate}>{insight.date}</div>
      <button className={styles.aiInsightButton}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={styles.aiInsightIcon}
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
            clipRule="evenodd"
          />
        </svg>
      </button>
    </div>
  </div>
);

// Recent experiences component
const RecentExperience: React.FC<{
  experience: { type: string; url: string; text: string };
}> = ({ experience }) => (
  <div className={styles.recentExperienceCard}>
    <div className={styles.recentExperienceMedia}>
      <img src={experience.url} alt="Experience" className={styles.recentExperienceImage} />
    </div>
    <p className={styles.recentExperienceText}>{experience.text.substring(0, 100)}...</p>
  </div>
);

const DashboardPage: React.FC = () => {
  const [data] = useState<MockData>(mockData);

  const captions = Object.keys(data.wessexStudentLiving.scores).reduce((acc, key) => ({ ...acc, [key]: key }), {});

  const radarData = [
    {
      data: Object.fromEntries(Object.entries(data.wessexStudentLiving.scores).map(([k, v]) => [k, v / 100])),
      meta: { color: "#5A67D8" },
    },
  ];

  return (
    <div className={styles.analyticsDashboard}>
      <div className={styles.dashboardContainer}>
        {/* Main Section */}
        <div className={styles.mainSection}>
          {/* Index Score Card */}
          <div className={styles.card}>
            <h2 className={styles.cardTitle}>Wessex Student Living</h2>
            <div className={styles.cardSubtitleContainer}>
              <span className={styles.cardSubtitle}>Index score</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={styles.dropdownIcon}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <div className={styles.radialChartContainer}>
              <RadarChart
                captions={captions}
                data={radarData}
                size={400}
                options={{
                  scales: 5,
                  captionMargin: 40,
                }}
              />

              <div className={styles.centerIndex}>
                <div className={styles.indexLabel}>Index Score</div>
                <div className={styles.indexValue}>{data.wessexStudentLiving.indexScore}</div>
              </div>
            </div>
          </div>

          <div className={styles.kpiInsightsSection}>
            <div className={styles.kpisRecentResponses}>
              {/* KPIs Section */}
              <div className={styles.kpiCard}>
                <h2 className={styles.cardTitle}>KPIs</h2>
                <div className={styles.kpiCirclesContainer}>
                  <ScoreCircle label="NPS" score={data.kpis.nps} />
                  <ScoreCircle label="CSAT" score={data.kpis.csat} />
                </div>
                <div className={styles.buttonContainer}>
                  <button className={styles.primaryButton}>See more</button>
                </div>
              </div>

              {/* Recent Responses */}
              <div className={styles.recentResponsesCard}>
                <h2 className={styles.cardTitle}>Recent responses</h2>
                <div className={styles.progressBarsContainer}>
                  {data.recentResponses.map((res, index) => (
                    <ProgressBar key={index} label={res.name} score={res.score} color={res.color} />
                  ))}
                </div>
              </div>
            </div>

            {/* AI Insights Section */}
            <div className={styles.aiInsightsCard}>
              <h2 className={styles.cardTitle}>AI insights</h2>
              <div className={styles.aiInsightsHeader}>
                <div className={styles.aiInsightsHeaderText}>Overview</div>
                <div className={styles.aiInsightsHeaderTextRight}>Date</div>
              </div>
              <div className={styles.aiInsightsList}>
                {data.aiInsights.map((insight, index) => (
                  <AIInsight key={index} insight={insight} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Experiences Section */}
        <div className={styles.recentExperiencesCardMain}>
          <h2 className={styles.cardTitle}>Recent experiences</h2>
          <div className={styles.tagContainer}>
            {["All", "Noise", "Lifts", "Maintenance", "Cleaning", "Housemates"].map((tag) => (
              <button
                key={tag}
                className={`${styles.tagButton} ${tag === "All" ? styles.tagButtonActive : styles.tagButtonInactive}`}
              >
                {tag}
              </button>
            ))}
          </div>
          <div className={styles.experiencesList}>
            {data.recentExperiences.map((exp, index) => (
              <RecentExperience key={index} experience={exp} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
