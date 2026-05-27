import React from "react";
import {
  getPersonStructuredData,
  getWebSiteStructuredData,
  getProfilePageStructuredData,
  getBreadcrumbStructuredData,
} from "@/lib/structured-data";

export default function StructuredData() {
  const personData = getPersonStructuredData();
  const websiteData = getWebSiteStructuredData();
  const profileData = getProfilePageStructuredData();
  const breadcrumbData = getBreadcrumbStructuredData();

  return (
    <>
      {/* Person Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personData) }}
      />
      
      {/* Website Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteData) }}
      />
      
      {/* Profile Page Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileData) }}
      />
      
      {/* Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
      />
    </>
  );
}
