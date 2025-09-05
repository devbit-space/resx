"use client";

import React, { useState } from "react";
import Image from "next/image";
import classNames from "classnames";

import Icon from "@/components/_basic/Icon";
import Input from "@/components/_basic/Input";
import CustomRating from "@/components/_basic/CustomRating";
import { Slider } from "@/components/ui/slider";

import styles from "./styles.module.scss";
interface Review {
  id: number;
  source: string;
  property: string;
  rating: number;
  date: string;
  text: string;
}

const dummyReviews: Review[] = [
  {
    id: 1,
    source: "Google",
    property: "Albans House",
    rating: 5,
    date: "Jun 20, 2025",
    text: "I absolutely loved my time here! The location is perfect – right next to the university and tons of cafes. The staff were always friendly and helpful...",
  },
  {
    id: 2,
    source: "Google",
    property: "Riverside Suites",
    rating: 4,
    date: "May 18, 2025",
    text: "This is a sample review for Riverside Suites from Booking.com. It was a decent stay, some aspects could be improved but overall satisfactory.",
  },
  {
    id: 3,
    source: "Yelp",
    property: "Seaside Retreat",
    rating: 4.5,
    date: "Apr 12, 2025",
    text: "A very peaceful and relaxing stay by the beach. The rooms were spacious and clean. Loved the view, but the food could be improved a little.",
  },
  {
    id: 4,
    source: "Student Crowd",
    property: "Greenwich Towers",
    rating: 3.5,
    date: "Mar 15, 2025",
    text: "Good location and decent price. However, the service was not up to par, and the amenities were lacking. Could use some improvements, but okay for short stays.",
  },
  {
    id: 5,
    source: "Reddit",
    property: "Mountain View Lodge",
    rating: 4,
    date: "Feb 5, 2025",
    text: "Great views and peaceful environment. A nice place to get away from the hustle and bustle. The only downside was the Wi-Fi, which wasn’t great, but overall a solid experience.",
  },
];

const ReputationInboxPage = () => {
  const [selectedReview, setSelectedReview] = useState<Review>(dummyReviews[0]);
  const [searchRatingValue, setSearchRatingValue] = useState<number>(3);
  const [openReplyForm, setOpenReplyForm] = useState<boolean>(false);
  const handleArrowClick = (direction: "left" | "right") => {
    const currentIndex = dummyReviews.findIndex((review) => review.id === selectedReview.id);
    if (direction === "left" && currentIndex > 0) {
      setSelectedReview(dummyReviews[currentIndex - 1]);
    } else if (direction === "right" && currentIndex < dummyReviews.length - 1) {
      setSelectedReview(dummyReviews[currentIndex + 1]);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.leftPanel}>
        <p className="text-black font-bold text-[20px] mb-10"> Latest reviews </p>
        <div className={styles.searchBar}>
          <Input
            type="text"
            placeholder="Search reviews..."
            icon={<Icon name="Search" className={styles.searchIcon} />}
            className="!w-[50%]"
          />
          <select name="ratingValue" className={styles.select}>
            <option value="Google">Google</option>
            <option value="Student Crowd">Student Crowd</option>
            <option value="Yelp">Yelp</option>
            <option value="Reddit">Reddit</option>
          </select>
          <div className="flex flex-col gap-5">
            <CustomRating initialValue={searchRatingValue} size={25} />
            <Slider
              defaultValue={[searchRatingValue]}
              max={5}
              step={1}
              onValueChange={(value) => setSearchRatingValue(value[0])}
            />
          </div>
        </div>
        <div className={styles.reviewList}>
          {dummyReviews.map((review) => (
            <div
              key={review.id}
              className={`${styles.reviewItem} ${selectedReview.id === review.id ? styles.active : ""}`}
              onClick={() => setSelectedReview(review)}
            >
              <div className="w-50">
                <Image src="/Images/google_logo.png" width={35} height={35} alt="Google Logo" />
              </div>
              <div>
                <div className={styles.reviewHeader}>
                  <div className={styles.itemInfoGroup}>
                    <span className={styles.source}>{review.source}</span>
                    <span className={styles.property}>{review.property}</span>
                    <span className={styles.rating}>
                      <CustomRating initialValue={review.rating} size={25} />
                    </span>
                  </div>
                  <div className={styles.itemInfoAction}>
                    <span className={styles.date}>{review.date}</span>
                    <Icon name="AllowLeftReply" className={styles.icon} />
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
      <div className={styles.rightPanel}>
        <div className={styles.previewWrapper}>
          <div className={styles.arrows}>
            <div onClick={() => handleArrowClick("left")}>
              <Icon name="ArrowLeft" className="w-50 h-40" />
            </div>
            <div onClick={() => handleArrowClick("right")}>
              <Icon name="ArrowRight" className="w-50 h-40" />
            </div>
          </div>
          <div className={styles.previewBox}>
            <div className={styles.previewHeader}>
              <h3 className={styles.title}>Preview</h3>
              <span className={styles.source}>{selectedReview.source}</span>
              <span className={styles.property}>{selectedReview.property}</span>
              <div className={styles.rating}>
                <CustomRating initialValue={selectedReview.rating} size={25} />
                <span className={styles.ratingValue}>{selectedReview.rating.toFixed(1)}</span>
              </div>
            </div>
            <p>{selectedReview.text}</p>
            <div className={styles.tags}>
              <span className={classNames(styles.tag, styles.normalFace)}>
                Price <Icon name="FaceNormal" className={styles.icon} />
              </span>
              <span className={styles.tag}>
                Comfort <Icon name="FaceSatisfied" className={styles.icon} />
              </span>
              <span className={styles.tag}>
                Design <Icon name="FaceSatisfied" className={styles.icon} />
              </span>
              <span className={styles.tag}>
                Location <Icon name="FaceSatisfied" className={styles.icon} />
              </span>
              <span className={styles.tag}>
                Staff <Icon name="FaceSatisfied" className={styles.icon} />
              </span>
            </div>
          </div>
        </div>
        <div className={styles.replyBox}>
          <p className="text-[20px] font-bold mb-20 text-start">Reply</p>
          {openReplyForm ? (
            <div className="flex flex-col gap-20">
              <textarea placeholder="Type your reply here..." className={styles.textarea} />
              <button className="bg-secondary font-bold text-[15px] py-10 px-20 rounded-md text-white">
                Send Reply
              </button>
            </div>
          ) : (
            <div className={styles.mainContentWrapper}>
              <div className={styles.googleAuth}>
                <Image src="/Images/google_logo.png" alt="Google" width={50} height={50} />
                <button className={styles.googleBtn} onClick={() => setOpenReplyForm(true)}>
                  Authenticate with Google
                </button>
                <p className="text-start">
                  Authenticate ownership of this property with Google to enable reply functionality within Reputation
                  Manager.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReputationInboxPage;
