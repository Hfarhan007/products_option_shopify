import React from "react";
import {
  Page,
  Card,
  Text,
  BlockStack,
  Box,
  InlineStack,
  Button,
    Icon,
} from "@shopify/polaris";
import { StarFilledIcon } from "@shopify/polaris-icons";

const apps = [
  {
    name: "MESA - Workflow Automation",
    rating: "4.9",
    reviews: "113",
    pricing: "Free plan available",
    description:
      "The easiest way to connect 100+ apps and automate your work.",
    link: "https://apps.shopify.com/mesa",
    icon: "https://images.prismic.io/mesa/d1c3771e-6e41-4f9b-b226-f133ada8662b_MESA_Icon__Blue-Blue_rounded.png?auto=format,compress",
    color: "#6366f1",
  },
  {
    name: "Uploadery",
    rating: "4.9",
    reviews: "389",
    pricing: "14-day free trial",
    description:
      "Give your customers the ability to send files with their order.",
    link: "https://apps.shopify.com/uploadery",
    icon: "https://images.prismic.io/mesa/9d30ab64-2956-4378-a19f-ae52375b9bf5_uploadery.png?auto=format,compress",
    color: "#6b7280",
  },
  {
    name: "Tracktor Order Tracking",
    rating: "4.9",
    reviews: "731",
    pricing: "Free plan available",
    description:
      "Track order lookup, add custom order statuses, and more!",
    link: "https://apps.shopify.com/tracktor",
    icon: "https://images.prismic.io/mesa/Z-b6vXdAxsiBwEwm_tracktor.png?auto=format,compress",
    color: "#ec4899",
  },
  {
    name: "Coin Currency Converter",
    rating: "4.8",
    reviews: "474",
    pricing: "14-day free trial",
    description:
      "Automatic currency conversion to reach more global customers!",
    link: "https://apps.shopify.com/coin",
    icon: "https://images.prismic.io/mesa/aJ4zFqTt2nPbaVz0_coin.png?auto=format,compress",
    color: "#10b981",
  },
  {
    name: "Smile",
    rating: "4.8",
    reviews: "113",
    pricing: "Free",
    description:
      "The most fun and effective way to get reviews on your products.",
    link: "https://apps.shopify.com/smile",
    icon: "https://images.prismic.io/mesa/aJ4zuaTt2nPbaV0d_smile.png?auto=format,compress",
    color: "#ec4899",
  },
  {
    name: "Kit Karts",
    rating: "4.5",
    reviews: "449",
    pricing: "14-day free trial",
    description: "Abandoned cart recovery.",
    link: "https://apps.shopify.com/kit-karts",
    icon: "https://images.prismic.io/mesa/aJ42v6Tt2nPbaV5M_kitkarts.png?auto=format,compress",
    color: "#0d9488",
  },
  {
    name: "Page Studio",
    rating: "4.5",
    reviews: "318",
    pricing: "14-day free trial",
    description:
      "Design beautiful pages by dragging and dropping.",
    link: "https://apps.shopify.com/page-studio",
    icon: "https://images.prismic.io/mesa/42254720-c876-4ede-9190-287b53223aac_pagestudio.png?auto=format,compress",
    color: "#dc2626",
  },
  {
    name: "Blog Studio",
    rating: "4.2",
    reviews: "251",
    pricing: "14-day free trial",
    description:
      "The brilliant drag-and-drop way to tell your story.",
    link: "https://apps.shopify.com/blog-studio",
    icon: "https://images.prismic.io/mesa/9494fbe6-f724-4082-bb42-571c55d8985c_icon-blogstudio%402x.png?auto=format,compress",
    color: "#7c3aed",
  },
  {
    name: "Bouncer",
    rating: "4.8",
    reviews: "93",
    pricing: "14-day free trial",
    description: "Deter underage visitors.",
    link: "https://apps.shopify.com/bouncer",
    icon: "https://images.prismic.io/mesa/aJ43p6Tt2nPbaV6s_bouncer.png?auto=format,compress",
    color: "#374151",
  },
  {
    name: "Fablet",
    rating: "4.8",
    reviews: "391",
    pricing: "Free plan available",
    description: "Instant mobile storefront.",
    link: "https://apps.shopify.com/fablet",
    icon: "https://images.prismic.io/mesa/aJ46LaTt2nPbaV-N_fablet.png?auto=format,compress",
    color: "#4f46e5",
  },
];

export default function MoreApps() {
  return (
    <Page title="Other Apps">
      <BlockStack gap="400">

        <Text variant="bodyLg" tone="subdued">
          Infinite Options is brought to you by a small, passionate team.
          Explore our integrations below.
        </Text>

        {apps.map((app, index) => (
          <Card key={index}>
            <Box padding="500">
              <InlineStack align="space-between" blockAlign="center">

                <InlineStack gap="400" blockAlign="center">

                  <Box
                    style={{
                      width: "56px",
                      height: "56px",
                      borderRadius: "12px",
                      backgroundColor: app.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src={app.icon}
                      alt={app.name}
                      style={{
                        width: "32px",
                        height: "32px",
                        objectFit: "contain",
                      }}
                    />
                  </Box>

                  <BlockStack gap="100">
                    <Text variant="headingSm">
                      {app.name}
                    </Text>
                        <InlineStack gap="200" blockAlign="center">
                        <Icon source={StarFilledIcon} tone="success" />
                        <Text variant="bodySm" tone="subdued" as="span">
                            {app.rating} ({app.reviews}) • {app.pricing}
                        </Text>
                        </InlineStack>
                    <Text variant="bodySm" tone="subdued">
                      {app.description}
                    </Text>
                  </BlockStack>
                </InlineStack>

               <Button
                url={app.link}
                target="_blank"
                variant="secondary"
                >
                View on App Store
                </Button>

              </InlineStack>
            </Box>
          </Card>
        ))}

      </BlockStack>
    </Page>
  );
}