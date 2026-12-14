import { Suspense } from "react";
import PortfolioSubpage from "../../components/PortfolioSubpage";
import ShowcaseSection from "../../components/ShowcaseSection";

export default function WebsitePage() {
  return (
    <PortfolioSubpage page="website">
      <Suspense fallback={null}>
        <ShowcaseSection kind="website" />
      </Suspense>
    </PortfolioSubpage>
  );
}
