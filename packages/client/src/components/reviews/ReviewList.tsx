import StartRaitong from './StartRaitong';
import { useMutation, useQuery } from '@tanstack/react-query';
import { Button } from '../ui/button';
import { HiSparkles } from 'react-icons/hi2';
import ReviewSkeleton from './ReviewSkeleton';
import {
   reviewsApi,
   type GetReviewsResponse,
   type summarizeResponse,
} from './reviewsApi';

interface ReviewListProps {
   productId: number;
}

const ReviewList = ({ productId }: ReviewListProps) => {
   const reviewsQuery = useQuery<GetReviewsResponse>({
      queryKey: ['reviews', productId],
      queryFn: () => reviewsApi.fetchReviews(productId),
   });

   const summaryMutations = useMutation<summarizeResponse>({
      mutationFn: () => reviewsApi.summrizeReviews(productId),
   });

   const currentSummary =
      reviewsQuery.data?.summary || summaryMutations.data?.summary;

   if (reviewsQuery.isLoading) {
      return (
         <div className="flex flex-col gap-5">
            {[1, 2, 3].map((i) => (
               <ReviewSkeleton key={i} />
            ))}
         </div>
      );
   }

   if (reviewsQuery.isError) {
      return (
         <p className="text-red-500">Could not fetch the reviews. Try again!</p>
      );
   }
   if (!reviewsQuery.data?.reviews.length) return null;

   return (
      <div>
         <div className="mb-5">
            {currentSummary ? (
               <p>{currentSummary}</p>
            ) : (
               <div>
                  <Button
                     onClick={() => summaryMutations.mutate()}
                     className="cursor-pointer"
                     disabled={summaryMutations.isPending}
                  >
                     <HiSparkles />
                     Summrize
                  </Button>
                  {summaryMutations.isPending && (
                     <div className="py-3">
                        <ReviewSkeleton />
                     </div>
                  )}
                  {summaryMutations.isError && (
                     <p className="text-red-500">
                        Could not summarize reviews. Try again!
                     </p>
                  )}
               </div>
            )}
         </div>
         <div className="flex flex-col gap-5">
            {reviewsQuery.data &&
               reviewsQuery.data.reviews.map((review) => (
                  <div key={review.id}>
                     <div className="font-semibold">{review.author}</div>
                     <div>
                        <StartRaitong value={review.rating} />
                     </div>
                     <p className="py-2">{review.content}</p>
                  </div>
               ))}
         </div>
      </div>
   );
};

export default ReviewList;
