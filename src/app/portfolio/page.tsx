import type { Metadata } from "next";
import { SideProjects } from "@/components/side-projects";
import PortfolioView from "./portfolio-view";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Portfolio - Mohammed Aslam S",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <PortfolioView>
      <SideProjects />
    </PortfolioView>
  );
}
