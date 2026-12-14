export type Review = {
  quote: string;
  /** Name exactly as shown on the public review. */
  author: string;
  source: "Facebook" | "Google" | "Yelp";
  /** Link to where the review can be checked. */
  url: string;
};

/**
 * ONLY real reviews, copied word for word from a public source you can link to.
 * While the list is empty the site sends visitors to read reviews at the source.
 */
export const reviews: Review[] = [];
