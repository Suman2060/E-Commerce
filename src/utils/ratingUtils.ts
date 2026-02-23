// 📄 src/utils/ratingUtils.ts

export interface RatingBreakdown {
    stars: number;
    count: number;
    percentage: number;
}

/**
 * Algorithmically generates a realistic distribution of ratings
 * based on the average rate and total count from FakeStoreAPI.
 */
export const calculateRatingBreakdown = (rate: number, totalCount: number): RatingBreakdown[] => {
    // Initial counts for 1, 2, 3, 4, 5 stars
    const counts = [0, 0, 0, 0, 0];

    // We distribute the totalCount based on the rate.
    // The logic uses a "bell curve" centered around the 'rate'.
    for (let i = 0; i < totalCount; i++) {
        // Generate a random number that gravitates towards the 'rate'
        // Using a simple approximation of a normal distribution
        const random = (Math.random() + Math.random() + Math.random() + Math.random()) / 4;

        // Scale random (0-1) to (0.5-5.5) centered around 'rate'
        // We adjust the spread based on typical e-commerce distributions
        let star = Math.round(rate + (random - 0.5) * 3);

        // Clamp to 1-5 range
        star = Math.max(1, Math.min(5, star));

        counts[star - 1]++;
    }

    // To ensure the average of our breakdown matches exactly the API 'rate',
    // we could perform a "rebalancing" pass, but for UI display, 
    // a realistic-looking approximation is usually better than a stiff mathematical fit.

    return [5, 4, 3, 2, 1].map(star => {
        const count = counts[star - 1];
        return {
            stars: star,
            count: count,
            percentage: totalCount > 0 ? (count / totalCount) * 100 : 0
        };
    });
};
