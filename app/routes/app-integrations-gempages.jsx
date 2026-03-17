import React from "react";
import {
  Page,
  Card,
  Text,
  BlockStack,
  Box,
  Banner,
  Divider,
  Button,
  InlineStack,
} from "@shopify/polaris";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@shopify/polaris-icons";

export default function GemPagesIntegration() {
  return (
    <Page
      title="GemPages"
      subtitle="INTEGRATIONS"
    >
      <Card>
        <Box padding="600">
          <BlockStack gap="500">

            {/* Intro */}
            <Text variant="bodyLg">
              If you wish to integrate Infinite Options with GemPages,
              follow the instructions below:
            </Text>

            {/* STEP 1 */}
            <BlockStack gap="200">
              <Text variant="headingSm">1. Navigate to Apps</Text>
              <Text>
                Click on <strong>GemPages Drag & Drop Page Builder</strong>.
              </Text>
            </BlockStack>

            {/* STEP 2 */}
            <BlockStack gap="200">
              <Text variant="headingSm">2. Go to Product Pages</Text>
              <Text>
                Navigate into <strong>Product Pages</strong> to reveal all product pages.
              </Text>
            </BlockStack>

            {/* Screenshot 1 */}
            <Box
              padding="400"
              background="bg-surface"
              borderRadius="300"
              borderWidth="025"
              borderColor="border"
            >
              <img
                src="/images/preproduct.jpeg"
                alt="GemPages dashboard"
                style={{ width: "100%", borderRadius: "8px" }}
              />
            </Box>

            {/* STEP 3 */}
            <BlockStack gap="200">
              <Text variant="headingSm">3. Copy Install Snippet</Text>
              <Text>Copy the Infinite Options install snippet below:</Text>
            </BlockStack>

            {/* Code Block */}
            <Box
              background="bg-surface-secondary"
              padding="400"
              borderRadius="300"
              borderWidth="025"
              borderColor="border"
            >
              <Text
                as="pre"
                variant="bodySm"
                style={{ fontFamily: "monospace" }}
              >
{`<div id="infiniteoptions-container"></div>`}
              </Text>
            </Box>

            {/* STEP 4 */}
            <BlockStack gap="200">
              <Text variant="headingSm">4. Drag Liquid Element</Text>
              <Text>
                From the <strong>Elements</strong> tab, drag the{" "}
                <strong>Liquid</strong> element above the quantity selector
                or Add to Cart button.
              </Text>
            </BlockStack>

            {/* Screenshot 2 */}
            <Box
              padding="400"
              background="bg-surface"
              borderRadius="300"
              borderWidth="025"
              borderColor="border"
            >
              <img
                src="/images/gempages (3).jpeg"
                alt="Drag Liquid element"
                style={{ width: "100%", borderRadius: "8px" }}
              />
            </Box>
              <Box
              padding="400"
              background="bg-surface"
              borderRadius="300"
              borderWidth="025"
              borderColor="border"
            >
              <img
                src="/images/gempages (4).jpeg"
                alt="Drag Liquid element"
                style={{ width: "100%", borderRadius: "8px" }}
              />
            </Box>
            {/* STEP 5 */}
            <BlockStack gap="200">
              <Text variant="headingSm">5. Paste Code</Text>
              <Text>
                Paste the snippet inside the Custom Code editor and click{" "}
                <strong>Save</strong>.
              </Text>
            </BlockStack>

            {/* Screenshot 3 */}
            <Box
              padding="400"
              background="bg-surface"
              borderRadius="300"
              borderWidth="025"
              borderColor="border"
            >
              <img
                src="/images/gempages (5).jpeg"
                alt="Paste code"
                style={{ width: "100%", borderRadius: "8px" }}
              />
            </Box>
                 <Box
              padding="400"
              background="bg-surface"
              borderRadius="300"
              borderWidth="025"
              borderColor="border"
            >
              <img
                src="/images/gempages (6).jpeg"
                alt="Paste code"
                style={{ width: "100%", borderRadius: "8px" }}
              />
            </Box>
            {/* STEP 6 */}
            <BlockStack gap="200">
              <Text variant="headingSm">6. Publish</Text>
              <Text>Publish your changes.</Text>
            </BlockStack>

            <Divider />

            {/* Support Banner */}
            <Banner tone="info">
              Should you require further assistance, please contact the
              GemPages Support Team via email or live chat.
            </Banner>

            {/* Navigation */}
            <InlineStack align="space-between">
              <Button variant="plain" icon={ChevronLeftIcon}>
                Previous — Ecomposer
              </Button>

              <Button variant="plain" icon={ChevronRightIcon}>
                Next — PageFly
              </Button>
            </InlineStack>

            {/* Footer */}
            <Box paddingBlockStart="400">
              <Text variant="bodySm" tone="subdued">
                Last updated 7 months ago
              </Text>
            </Box>

          </BlockStack>
        </Box>
      </Card>
    </Page>
  );
}