import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Matt Hicks — Product Designer & Engineer";

export default function Image() {
  return ogImage({
    title: "Matt Hicks",
    meta: "218 approved government sites · 44 states · 5 Horizon awards (designer of record)",
  });
}
