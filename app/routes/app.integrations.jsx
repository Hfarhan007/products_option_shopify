import React, { useState } from "react";
import {
  Page,
  Layout,
  Card,
  Text,
  Button,
  InlineStack,
  BlockStack,
  Box,
  Banner,
  Thumbnail,
  Icon,
} from "@shopify/polaris";
import { StarFilledIcon } from "@shopify/polaris-icons";

const apps = [
  {
    id: "uploadery",
    name: "Uploadery",
    rating: 4.9,
    reviews: 389,
    pricing: "14-day free trial",
    description: "Let customers send files along with their order.",
    image:
      "https://images.prismic.io/mesa/9d30ab64-2956-4378-a19f-ae52375b9bf5_uploadery.png?auto=compress,format",
  },
  {
    id: "gempages",
    name: "GemPages Landing Page Builder",
    rating: 4.9,
    reviews: 3765,
    pricing: "Free plan available",
    description:
      "Build, customize and optimize store pages for conversion.",
    image:
      "https://images.prismic.io/mesa/aJ4c-qTt2nPbaVZV_gempages.png?auto=format,compress",
  },
  {
    id: "weglot",
    name: "Weglot",
    rating: 4.6,
    reviews: 1452,
    pricing: "Free plan available",
    description: "Translate your store into multiple languages.",
    image:
      "https://images.prismic.io/mesa/d5c141e1-e9df-426d-ba15-8b70a1bd159e_weglot.png?auto=compress,format",
  },
  {
    id: "uporder",
    name: "UpOrder",
    rating: 4.6,
    reviews: 582,
    pricing: "Free to install",
    description:
      "Email notification templates, smart upsells & unique discounts.",
    image:
      "https://images.prismic.io/mesa/aFILzLNJEFaPYDBZ_uporder.webp?auto=format,compress",
  },
  {
    id: "preproduct",
    name: "PreProduct",
    rating: 5,
    reviews: 59,
    pricing: "7-day free trial",
    description:
      "A smarter way to launch products (pay later pre-orders & more).",
    image:
      "https://images.prismic.io/mesa/270fe3c5-7473-4b2b-adc0-3f9d2ce740d2_preproduct.webp?auto=compress,format",
  },
];

export default function PartnerAppsIntegration() {
  const [loadingId, setLoadingId] = useState(null);

  const handleReadDoc = (id) => {
    setLoadingId(id);
    setTimeout(() => setLoadingId(null), 400);
  };

  return (
    <Box background="bg-subdued" padding="600">
      {/* Center Container */}
   <Box maxWidth="" minWidth="0">
        <Page
        
          subtitle="Seamlessly connect your custom Product Options with these Shopify apps from our partners."
        >
          <Layout>
            <Layout.Section>
              <BlockStack gap="400">
                {apps.map((app) => (
                  <Card key={app.id} roundedAbove="sm">
                    <Box padding="500">
                      <InlineStack
                        align="space-between"
                        blockAlign="center"
                        gap="500"
                      >
                        {/* LEFT SIDE */}
                        <InlineStack gap="400" blockAlign="center">
                          <Thumbnail
                            source={app.image}
                            alt={app.name}
                            size="large"
                          />

                          <BlockStack gap="100">
                            <Text variant="headingMd" as="h3">
                              {app.name}
                            </Text>

                            <InlineStack gap="200" blockAlign="center">
                              <Icon
                                source={StarFilledIcon}
                                tone="success"
                              />
                              <Text
                                variant="bodySm"
                                fontWeight="semibold"
                                tone="success"
                              >
                                {app.rating}
                              </Text>

                              <Text variant="bodySm" tone="subdued">
                                ({app.reviews.toLocaleString()})
                              </Text>

                              <Text variant="bodySm" tone="subdued">
                                •
                              </Text>

                              <Text variant="bodySm" tone="subdued">
                                {app.pricing}
                              </Text>
                            </InlineStack>

                            <Text variant="bodyMd" tone="subdued">
                              {app.description}
                            </Text>
                          </BlockStack>
                        </InlineStack>

                        {/* RIGHT BUTTON */}
                        <Button
                          variant="secondary"
                          loading={loadingId === app.id}
                          onClick={() => handleReadDoc(app.id)}
                        >
                          Read the doc
                        </Button>
                      </InlineStack>
                    </Box>
                  </Card>
                ))}
              </BlockStack>
            </Layout.Section>

            <Layout.Section>
              <Banner tone="info" title="Need help choosing?">
                <p>
                  Contact our support team to find the perfect integration
                  for your store.
                </p>
              </Banner>
            </Layout.Section>
          </Layout>
        </Page>
      </Box>
    </Box>
  );
}