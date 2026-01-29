/**
 * Logic Rules:
 * - High fat (>20g) -> unhealthy
 * - High sodium (>500mg) -> unhealthy
 * - Low fiber (<3g) -> unhealthy
 * - More additives -> reduce rating
 */

export const analyzeHealthiness = (product) => {
  let rating = 5;
  let reasons = [];

  if (product.fat > 20) {
    rating -= 1.5;
    reasons.push("High Fat Content");
  }

  if (product.sodium > 500) {
    rating -= 1.5;
    reasons.push("High Sodium");
  }

  if (product.fiber < 3) {
    rating -= 1;
    reasons.push("Low Fiber");
  }

  if (product.additives && product.additives.length > 0) {
    const penalty = Math.min(product.additives.length * 0.5, 1);
    rating -= penalty;
    if (penalty > 0) {
      reasons.push("Contains Additives");
    }
  }

  // Ensure rating is within 1-5
  rating = Math.max(1, Math.min(5, rating));

  return {
    rating: Math.round(rating * 10) / 10,
    status: rating >= 3.5 ? "Healthy" : "Unhealthy",
    reasons: reasons
  };
};
