"use client";

import styles from "./styles.module.scss";
import Link from "next/link";
import { IconType } from "react-icons";
import { BiChevronRight } from "react-icons/bi";

type AnalysisOptionProps = {
  label: string;
  value: string;
  IconAction: IconType;
  href: string;
};

export const AnalysisOption = ({
  IconAction,
  label,
  value,
  href,
}: AnalysisOptionProps) => {
  return (
    <div className={styles.analysisOptionContainer}>
      <Link href={href} className={styles.moreInfosLink}>
        <span>Ver mais</span>
        <BiChevronRight />
      </Link>
      <div className={styles.content}>
        <div className={styles.iconContainer}>
          <IconAction />
        </div>
        <div className={styles.valueContent}>
          <span>{label}</span>
          <h3>{value}</h3>
        </div>
      </div>
    </div>
  );
};
