import { formatPrice } from "../../app/format";
import type { Plan } from "../../app/types";
import styles from "./PlanCard.module.css";
import { Link } from "react-router";

type PlanCardProps = {
  plan: Plan;
};

export function PlanCard({ plan }: PlanCardProps) {
  return (
    <article className={styles.card}>
      <Link to="/classes">Ver clases</Link>
      <span className={styles.name}>{plan.name}</span>
      <span className={styles.price}>
        {formatPrice(plan.monthlyPrice)}
        <span className={styles.month}> /mes</span>
      </span>
    </article>
  );
}