import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/features/home/HomePage";

export const Route = createFileRoute("/bn/")({
  head: () => ({
    meta: [
      { title: "আরআর লিথিয়াম ব্যাটারি — LiFePO4 স্টোরেজ ও সোলার সিস্টেম | খুলনা বিভাগ" },
      {
        name: "description",
        content:
          "খুলনা বিভাগের ৬ জেলায় LiFePO4 লিথিয়াম ব্যাটারি, হাইব্রিড ও অন-গ্রিড ইনভার্টার, নেট মিটারিং ২০২৫ সহায়তা এবং লোড ক্যালকুলেটর।",
      },
    ],
  }),
  component: HomePage,
});
