import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const CustomStar = ({ filled, onClick, className }: { filled: boolean; onClick: () => void; className?: string }) => (
  <Star
    className={`w-5 h-5 cursor-pointer transition-all duration-300 ${filled ? 'fill-foreground text-foreground' : 'text-muted-foreground/30 hover:text-muted-foreground/60'} ${className}`}
    onClick={onClick}
    strokeWidth={1}
  />
);

const ReviewProduct = () => {
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const submitReview = () => {
    console.log("Review submitted:", { rating, review });
    setIsOpen(false);
    setRating(0);
    setReview("");
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="w-full h-14 font-light text-[10px] uppercase tracking-[0.2em] rounded-none border-border/60 hover:border-foreground hover:bg-transparent transition-all duration-500"
        >
          Post a Review
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md !rounded-none border-none bg-white/90 backdrop-blur-2xl shadow-2xl p-0 overflow-hidden">
        <div className="p-8 space-y-8">
          <DialogHeader>
            <DialogTitle className="text-xs uppercase tracking-[0.3em] font-bold">Write a Review</DialogTitle>
          </DialogHeader>

          <div className="space-y-8">
            <div className="space-y-4">
              <label className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">Rating</label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <CustomStar
                    key={star}
                    filled={star <= rating}
                    onClick={() => setRating(star)}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">Your Thoughts</label>
              <div className="relative group">
                <Textarea
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  placeholder="Share your experience with this piece..."
                  className="min-h-32 resize-none rounded-none border-0 border-b border-border/60 focus-visible:ring-0 focus-visible:border-foreground transition-all duration-500 font-light placeholder:text-muted-foreground/30 bg-transparent px-0 text-base"
                />
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-foreground scale-x-0 group-focus-within:scale-x-100 transition-transform duration-700 origin-left" />
              </div>
            </div>

            <div className="pt-4 flex gap-4">
              <Button
                onClick={submitReview}
                disabled={rating === 0 || review.trim() === ""}
                className="flex-1 h-14 bg-foreground text-background hover:bg-neutral-800 font-light text-[10px] uppercase tracking-widest rounded-none transition-all disabled:opacity-20"
              >
                Send Review
              </Button>
              <Button
                variant="ghost"
                onClick={() => setIsOpen(false)}
                className="h-14 font-light text-[10px] uppercase tracking-widest rounded-none hover:bg-secondary/50 transition-all px-8"
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ReviewProduct;