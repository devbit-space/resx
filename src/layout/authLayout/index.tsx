"use client";
import React, { ReactNode, useEffect } from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import styles from "./style.module.scss";

type Props = {
  children: ReactNode;
};

const AppAuthLayout: React.FC<Props> = ({ children }) => {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.imageSection}>
        <Carousel className={styles.carouselWrapper} setApi={setApi}>
          <CarouselContent>
            {Array.from({ length: 5 }).map((_, index) => (
              <CarouselItem key={index}>
                <div className={styles.slide}>
                  <div className={styles.imageContainer}>
                    <Image
                      src="/Images/review.png"
                      alt="review"
                      width={300}
                      height={150}
                      className={styles.overlayImage}
                    />
                    <Image src="/Images/chart.png" alt="auth" width={450} height={450} className={styles.mainImage} />
                  </div>

                  <div className={styles.textWrapper}>
                    <p className={styles.heading}>Manage Reputation</p>
                    <p className={styles.description}>
                      Take control of your online reputation and influence AI understanding of your portfolio.
                    </p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className={styles.dots}>
            <div className={styles.arrowWrapper}>
              <CarouselPrevious className={styles.arrow} />
            </div>
            <div className={styles.dotWrapper}>
              {Array.from({ length: 5 }).map((_, index) => (
                <span key={index} className={`${styles.dot} ${index === current - 1 ? styles.activeDot : ""}`} />
              ))}
            </div>
            <div className={styles.arrowWrapper}>
              <CarouselNext className={styles.arrow} />
            </div>
          </div>
        </Carousel>
      </div>
      <div className={styles.contents}>{children}</div>
    </div>
  );
};

export default AppAuthLayout;
