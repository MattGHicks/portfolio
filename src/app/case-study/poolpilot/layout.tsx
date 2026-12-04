import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "PoolPilot — Matt Hicks",
  description:
    "PoolPilot — a self-hosted smart pool controller designed and built end-to-end: reverse-engineered RS-485 pump protocol, hand-wired ESP32 bridge hardware, and a real-time mobile app that ran the family pool from June to mid-September 2026.",
};

export default function PoolPilotLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
