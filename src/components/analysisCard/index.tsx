import styles from "./styles.module.scss";
import { IconType } from "react-icons";

type AnalysisCardProps = {
  Icon: IconType;
  label: string;
  value: string;
};

export const AnalysisCard = ({ Icon, label, value }: AnalysisCardProps) => {
  return (
    <div className={styles.analysisCard}>
      <div className={styles.iconContainer}>
        <Icon />
      </div>
      <div className={styles.texts}>
        <span>{label}</span>
        <h4>{value}</h4>
      </div>
    </div>
  );
};
