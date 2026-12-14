import { Suspense } from "react";
import PortfolioSubpage from "../../components/PortfolioSubpage";
import DesignProjectsSection from "../../components/DesignProjectsSection";

export default function DesignPage() {
  return (
    <PortfolioSubpage page="design">
      <Suspense fallback={null}>
        <DesignProjectsSection />
      </Suspense>
    </PortfolioSubpage>
  );
}
