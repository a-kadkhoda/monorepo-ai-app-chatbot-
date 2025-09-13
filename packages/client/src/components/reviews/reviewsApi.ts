import axios from 'axios';

export interface Review {
   id: number;
   author: string;
   content: string;
   rating: number;
   createdAt: string;
}

export type GetReviewsResponse = {
   summary: string | null;
   reviews: Review[];
};
export type summarizeResponse = {
   summary: string;
};

export const reviewsApi = {
   fetchReviews(productId: number) {
      return axios
         .get<GetReviewsResponse>(`/api/products/${productId}/reviews`)
         .then((res) => res.data);
   },
   summrizeReviews(productId: number) {
      return axios
         .post<summarizeResponse>(
            `/api/products/${productId}/reviews/summarize`
         )
         .then((res) => res.data);
   },
};
