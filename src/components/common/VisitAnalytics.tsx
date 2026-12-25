"use client";

import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

/** Blog History가 iframe으로 띄운 홈은 실제 방문이 아니므로 집계하지 않는다 */
const skipInIframe = <T,>(event: T) =>
  window.self === window.top ? event : null;

const VisitAnalytics = () => {
  return (
    <>
      <Analytics beforeSend={skipInIframe} />
      <SpeedInsights beforeSend={skipInIframe} />
    </>
  );
};

export default VisitAnalytics;
