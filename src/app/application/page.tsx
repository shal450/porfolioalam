import { Suspense } from "react";
import PortfolioSubpage from "../../components/PortfolioSubpage";
import ShowcaseSection from "../../components/ShowcaseSection";

export default function ApplicationPage() {
  return (
    <PortfolioSubpage page="application">
      <Suspense fallback={null}>
        <ShowcaseSection kind="application" />
      </Suspense>
    </PortfolioSubpage>
  );
}
