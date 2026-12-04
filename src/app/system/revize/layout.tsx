import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Revize at scale: 218 government sites — Matt Hicks",
  description:
    "218 approved government website designs across 44 states and five Horizon Interactive awards as designer of record, built on Revize's Figma design system.",
};

export default function RevizeSystemLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
