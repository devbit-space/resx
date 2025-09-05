"use client";
import Image from "next/image";
import React, { useState } from "react";
import classNames from "classnames";

import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { LineChart, CartesianGrid, Line, XAxis } from "recharts";
import CustomRating from "@/components/_basic/CustomRating";
import { inviteCategories } from "@/lib/constant";

import styles from "./styles.module.scss";
import Modal from "@/components/_basic/Modal";
import Input from "@/components/_basic/Input";
import Icon from "@/components/_basic/Icon";
const data = [
  {
    property: "Wessex Student Living",
    googleRating: 3.7,
    googleReviews: 111,
    studentCrowdRating: 4.5,
    studentCrowdReviews: 85,
    yelpRating: 4.6,
    date: "Jun 20, 2025",
    yelpReviews: 150,
    lastInvite: "Yesterday",
    tooltip: "Popular among students with good overall ratings.",
    text: "I absolutely loved my time here! The location is perfect – right next to the university and tons of cafes. The staff were always friendly and helpful...",
  },
  {
    property: "Albans House",
    googleRating: 3.4,
    date: "Jun 20, 2025",
    googleReviews: 236,
    studentCrowdRating: 4.2,
    studentCrowdReviews: 224,
    yelpRating: 4.1,
    yelpReviews: 154,
    lastInvite: "28 days ago",
    tooltip: "Residents are generally positive but cite kitchens and bathrooms as areas needing improvement.",
    text: "I absolutely loved my time here! The location is perfect – right next to the university and tons of cafes. The staff were always friendly and helpful...",
  },
  {
    date: "Jun 20, 2025",
    property: "Barnet Lofts",
    googleRating: 4.2,
    googleReviews: 95,
    studentCrowdRating: null,
    studentCrowdReviews: 4,
    yelpRating: 4.0,
    yelpReviews: 135,
    lastInvite: "14 days ago",
    tooltip: "Small property with limited Student Crowd feedback.",
    text: "I absolutely loved my time here! The location is perfect – right next to the university and tons of cafes. The staff were always friendly and helpful...",
  },
  {
    property: "Tewkesbury Point",
    googleRating: 3.4,
    date: "Jun 20, 2025",
    googleReviews: 249,
    studentCrowdRating: 3.2,
    studentCrowdReviews: 176,
    yelpRating: 3.4,
    yelpReviews: 120,
    lastInvite: "20 days ago",
    tooltip: "Mixed reviews, often mentioning outdated interiors.",
    text: "I absolutely loved my time here! The location is perfect – right next to the university and tons of cafes. The staff were always friendly and helpful...",
  },
  {
    property: "Mortimer's Cross",
    date: "Jun 20, 2025",
    googleRating: 4.2,
    googleReviews: 62,
    studentCrowdRating: 3.4,
    studentCrowdReviews: 190,
    yelpRating: 3.3,
    yelpReviews: 208,
    lastInvite: "6 days ago",
    tooltip: "Solid Google reviews but less favorable Yelp ratings.",
    text: "I absolutely loved my time here! The location is perfect – right next to the university and tons of cafes. The staff were always friendly and helpful...",
  },
];

const chartData = data.map((row) => ({
  name: row.property,
  google: row.googleReviews ?? null,
  studentCrowd: row.studentCrowdReviews ?? null,
  yelp: row.yelpReviews,
  reddit: Math.random() * 100 + 100,
}));

const chartConfig = {
  google: {
    label: "Google",
    color: "#636AE8",
  },
  studentCrowd: {
    label: "Student Crowd",
    color: "#E8618C",
  },
  yelp: {
    label: "Yelp",
    color: "#22CCB2",
  },
  reddit: {
    label: "Reddit",
    color: "#EFB034",
  },
} satisfies ChartConfig;

export default function ReputationMangerPage() {
  const [activeInviteCategoryIndex, setActiveInviteCategoryIndex] = useState(1);
  const [outReachModalOpen, setOutReachModalOpen] = useState(false);
  return (
    <>
      <div className={styles.container}>
        <div className={styles.cardWrapper}>
          <div className={classNames(styles.card, styles.overview)}>
            <h2 className={styles.title}>Brand/property rating overview</h2>
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Brand / property</th>
                    <th>Google</th>
                    <th>Student Crowd</th>
                    <th>Yelp</th>
                    <th>Last invite</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((row, i) => (
                    <tr key={i}>
                      <td className={styles.tooltip}>
                        <span>{row.property}</span>
                        <span className={styles.tooltipText}>{row.tooltip}</span>
                      </td>
                      <td>
                        <span className={styles.rating}>{row.googleRating.toFixed(1)}</span>{" "}
                        <span className={styles.reviews}> ({row.googleReviews} reviews)</span>
                        <div className={styles.triangle}></div>
                      </td>
                      <td>
                        <span className={styles.rating}>
                          {row.studentCrowdRating ? row.studentCrowdRating.toFixed(1) : "-"}{" "}
                        </span>{" "}
                        <span className={styles.reviews}>({row.studentCrowdReviews} reviews)</span>
                        <div className={styles.triangle}></div>
                      </td>
                      <td>
                        <span className={styles.rating}>{row.yelpRating.toFixed(1)}</span>{" "}
                        <span className={styles.reviews}>({row.yelpReviews} reviews)</span>
                      </td>
                      <td className={styles.highlight}>
                        <span>{row.lastInvite}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className={styles.card}>
            <div className={styles.chartWrapper}>
              <div className={styles.chartTitle}>
                <div className={styles.legend}>
                  {Object.entries(chartConfig).map(([key, { label, color }]) => (
                    <div key={key} className={styles.legendItem}>
                      <span className={styles.legendCircle} style={{ backgroundColor: color }} />
                      <span className={styles.legendLabel}>{label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <ChartContainer config={chartConfig} className={styles.chart}>
                <LineChart
                  data={chartData}
                  margin={{
                    left: 12,
                    right: 12,
                  }}
                >
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="name"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tickFormatter={(value) => value.slice(0, 10)}
                  />
                  <ChartTooltip
                    cursor={false}
                    content={
                      <ChartTooltipContent
                        hideLabel
                        formatter={(value, name) => [name, ` ${value} invitations sent`]}
                      />
                    }
                  />
                  <Line
                    dataKey="google"
                    type="monotone"
                    stroke={chartConfig.google.color}
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    dataKey="studentCrowd"
                    type="monotone"
                    stroke={chartConfig.studentCrowd.color}
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line dataKey="yelp" type="monotone" stroke={chartConfig.yelp.color} strokeWidth={2} dot={false} />
                  <Line
                    dataKey="reddit"
                    type="monotone"
                    stroke={chartConfig.reddit.color}
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ChartContainer>
            </div>
            <div className={styles.summaryWrapper}>
              <h2>Summary</h2>
              <p>
                Overall, students praise the property for its excellent location near campus and friendly staff. The
                rooms are clean and modern, though some reviews mention that they can be a bit compact. Many residents
                appreciate the secure environment, well-maintained communal areas, and responsive maintenance team.
                Social events and study spaces are also frequently highlighted as positives.
              </p>
              <div className={styles.rating}>
                <span>Average platform rating:&nbsp;&nbsp;</span>{" "}
                <CustomRating initialValue={data[0].googleRating} size={25} /> &nbsp;{data[0].googleRating.toFixed(1)}
              </div>
            </div>
          </div>
          <div className={styles.card}>
            <div className={styles.reviewList}>
              {data.map(
                (review, index) =>
                  index < 2 && (
                    <div key={index} className={styles.reviewItem}>
                      <div className="w-50">
                        <Image
                          src={index % 2 === 1 ? "/Images/google_logo.png" : "/Images/student_logo.jpg"}
                          width={35}
                          height={35}
                          alt="Google Logo"
                        />
                      </div>
                      <div>
                        <div className={styles.reviewHeader}>
                          <div className={styles.itemInfoGroup}>
                            <span className={styles.source}>{index % 2 === 1 ? "Google" : "Student Crowd"}</span>
                            <span className={styles.reviewRating}>
                              <CustomRating initialValue={review.googleRating} size={25} />
                            </span>
                          </div>
                          <div className="flex text-[13px] text-gray flex-col gap-5">
                            <p className={styles.property}>{review.property}</p>
                            <p className={styles.property}>{review.date}</p>
                          </div>
                        </div>
                        <p className={styles.text}>{review.text}</p>
                      </div>
                    </div>
                  ),
              )}
            </div>
            <div className={styles.pagination}>
              <button className={styles.paginationBtn}>{"<  Previous"}</button>
              <span>Page 1 of 5</span>
              <button className={classNames(styles.paginationBtn, styles.btn_active)}>{"Next  >"}</button>
            </div>
          </div>
          <div className={styles.card}>
            <div className={styles.campaignWrapper}>
              <h2>Campaign goal</h2>
              <div className={styles.body}>
                {inviteCategories.map((item, index) => (
                  <div
                    key={index}
                    className={classNames(styles.itemWrapper, activeInviteCategoryIndex === index && styles.itemActive)}
                    onClick={() => setActiveInviteCategoryIndex(index)}
                  >
                    <label className={styles.radioItem}>
                      <input type="radio" name="goal" checked={activeInviteCategoryIndex === index} readOnly />
                      <span
                        className={activeInviteCategoryIndex === index ? styles.activeOuterCircle : styles.outerCircle}
                      >
                        <span
                          className={
                            activeInviteCategoryIndex === index ? styles.activeInnerCircle : styles.innerCircle
                          }
                        ></span>
                      </span>
                      {item.label}
                    </label>
                    <p>{item.invites} invites</p>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
              <div className={styles.action}>
                <div className={styles.manualInvitWrapper}>
                  <input type="radio" name="custom" className={styles.radio} />
                  <span className={styles.line}></span>
                  <span className={styles.text}>Manually select residents to invite to each platform.</span>
                </div>
                <button className={styles.button} onClick={() => setOutReachModalOpen(true)}>
                  Boost Reputation
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Modal show={outReachModalOpen} onClose={() => setOutReachModalOpen(false)} className="overflow-auto">
        <h2 className="text-[24px] font-bold color-[#171A1FFF] line-height-[36px] pl-30">
          Reputation campaign builder
        </h2>
        <div className={styles.modalContainer}>
          <div className={styles.modalCardWrapper}>
            <div className={styles.modalLeftSidePanel}>
              <div className={styles.card}>
                <h2>All resident experiences</h2>
                <div className="mb-10">
                  <Input
                    type="text"
                    name="search"
                    placeholder="Search reviews..."
                    icon={<Icon name="Search" className={styles.searchIcon} />}
                    className="!w-[50%] !bg-white"
                  />
                </div>

                <div className={styles.reviewList}>
                  {data.map((review, index) => (
                    <div key={index} className={styles.reviewItem}>
                      <div className="w-50">
                        <Image
                          src={index % 2 === 1 ? "/Images/google_logo.png" : "/Images/student_logo.jpg"}
                          width={35}
                          height={35}
                          alt="Google Logo"
                        />
                      </div>
                      <div>
                        <div className={styles.reviewHeader}>
                          <div className={styles.itemInfoGroup}>
                            <span className={styles.source}>{index % 2 === 1 ? "Google" : "Student Crowd"}</span>
                            <span className={styles.property}>{review.property}</span>
                            <span className={styles.reviewRating}>
                              <CustomRating initialValue={review.googleRating} size={25} />
                            </span>
                          </div>
                        </div>
                        <p className={styles.text}>{review.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className={styles.pagination}>
                  <button className={styles.paginationBtn}>{"<  Previous"}</button>
                  <span>Page 1 of 5</span>
                  <button className={classNames(styles.paginationBtn, styles.btn_active)}>{"Next  >"}</button>
                </div>
              </div>
            </div>
            <div className={styles.modalRightSidePanel}>
              <div className={styles.card}>
                <div className={styles.inviteHeader}>
                  <div className={styles.steps}>
                    <div className={`${styles.step} ${styles.active}`} />
                    <div className={styles.step} />
                    <div className={styles.step} />
                    <div className={styles.step} />
                  </div>
                  <div className={styles.content}>
                    <div className={styles.left}>
                      <Image src="/Images/google_logo.png" alt="Google" width={40} height={40} />
                      <span className={styles.title}>Google</span>
                    </div>
                    <span className={styles.divorceLine}></span>
                    <div className={styles.right}>
                      <span className={styles.info}>45 invitations selected</span>
                      <button className={styles.clearBtn}>Clear</button>
                    </div>
                  </div>
                </div>
                <div className={styles.reviewWrapper}>
                  <div className="self-center">
                    <Icon name="ArrowLeft" className="w-50 h-40" />
                  </div>
                  <div className={styles.reviewList}>
                    {data.map(
                      (review, index) =>
                        index < 4 && (
                          <div key={index} className={styles.reviewItem}>
                            <div>
                              <div className={styles.reviewHeader}>
                                <div className={styles.itemInfoGroup}>
                                  <span className={styles.source}>{index % 2 === 1 ? "Google" : "Student Crowd"}</span>
                                  <span className={styles.property}>{review.property}</span>
                                  <span className={styles.reviewRating}>
                                    <CustomRating initialValue={review.googleRating} size={25} />
                                  </span>
                                </div>
                              </div>
                              <p className={styles.text}>{review.text}</p>
                            </div>
                          </div>
                        ),
                    )}
                  </div>
                  <div className="self-center">
                    <Icon name="ArrowRight" className="w-50 h-40" />
                  </div>
                </div>
              </div>
              <div className={styles.card}>
                <div className={styles.modalCampaignWrapper}>
                  <div className={styles.modalBody}>
                    {inviteCategories.map((item, index) => (
                      <div
                        key={index}
                        className={classNames(
                          styles.modalItemWrapper,
                          activeInviteCategoryIndex === index && styles.itemActive,
                        )}
                        onClick={() => setActiveInviteCategoryIndex(index)}
                      >
                        <label className={styles.radioItem}>
                          <input type="radio" name="goal" checked={activeInviteCategoryIndex === index} readOnly />
                          <span
                            className={
                              activeInviteCategoryIndex === index ? styles.activeOuterCircle : styles.outerCircle
                            }
                          >
                            <span
                              className={
                                activeInviteCategoryIndex === index ? styles.activeInnerCircle : styles.innerCircle
                              }
                            ></span>
                          </span>
                          {item.label}
                        </label>
                        <p className={styles.invites}>{item.invites} invites</p>
                        <p>{item.description}</p>
                      </div>
                    ))}
                    <div className={styles.buttonWrapper}>
                      <h2>
                        {activeInviteCategoryIndex !== null && inviteCategories[activeInviteCategoryIndex].invites}{" "}
                        invitations selected
                      </h2>
                      <button className={styles.button}>Send Invites</button>
                    </div>
                  </div>
                  <div className={styles.action}>
                    <div className={styles.manualInvitWrapper}>
                      <input type="radio" name="custom" className={styles.radio} />
                      <span className={styles.line}></span>
                      <span className={styles.text}>Manually select residents to invite to each platform.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}
