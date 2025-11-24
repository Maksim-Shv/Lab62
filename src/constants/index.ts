import type { PostType } from "@/types";

// маппинг т.постов на цвета DaisyUI
export const POST_TYPE_COLORS: Record<PostType, string> = {
  Games: "primary",
  Sports: "secondary",
  Study: "accent",
};

// export const AVATARS = [
//   '/avatars/avatar1.png',
//   '/avatars/avatar2.png',
//   '/avatars/avatar3.png',
//   '/avatars/avatar4.png',
//   '/avatars/avatar5.png',
//   '/avatars/avatar6.png'
// ]

export const AVATARS = [
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Max",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Luna",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Oliver",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Sophie",
];

export const POST_TYPES: PostType[] = ["Games", "Sports", "Study"];
