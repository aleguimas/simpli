import { useState } from "react";
import { SEO } from "@/components/SEO";
import SalesPage from "@/components/edicao-video/SalesPage";
import { getTrackedCheckoutUrl } from "@/components/edicao-video/checkout";
import {
  PAGE_PATH,
  courseSeo,
  courseStructuredData,
} from "@/data/edicaoVideoIASeo";
import "@/components/edicao-video/edicao-video.css";

const EdicaoVideoIA = () => {
  const [checkoutUrl] = useState(getTrackedCheckoutUrl);

  return (
    <div className="academy ev-page min-h-screen">
      <SEO
        {...courseSeo}
        canonical={PAGE_PATH}
        structuredData={courseStructuredData}
      />
      <SalesPage checkoutUrl={checkoutUrl} />
    </div>
  );
};

export default EdicaoVideoIA;
