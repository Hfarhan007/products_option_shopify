import React from "react";
import {
  Page,
  Card,
  Text,
  BlockStack,
  Box,
  Divider,
  InlineStack,
  Button,
  Banner,
  Link,
} from "@shopify/polaris";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@shopify/polaris-icons";

export default function WeglotIntegration() {
  return (
    <Page title="Weglot" subtitle="INTEGRATIONS">
      <Card>
        <Box padding="600">
          <BlockStack gap="500">

            {/* Intro */}
            <Text variant="bodyLg">
              If you are using{" "}
              <Link
                url="https://apps.shopify.com/weglot"
                external
              >
                Translate Your Store – Weglot
              </Link>
              , follow the steps below to integrate Infinite Options
              with Weglot.
            </Text>

            <Divider />

            {/* STEP 1 */}
            <BlockStack gap="200">
              <Text variant="headingSm">
                1. Locate Dynamic Elements
              </Text>
              <Text>
                Go into your Weglot app and find the{" "}
                <strong>Dynamic elements</strong> field under:
                <br />
                <strong>Settings → Shopify Settings</strong>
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
                src="/images/weglot.png"
                alt="Weglot Dynamic Elements"
                style={{ width: "100%", borderRadius: "8px" }}
              />
            </Box>

            {/* STEP 2 */}
            <BlockStack gap="200">
              <Text variant="headingSm">
                2. Add Container Selector
              </Text>
              <Text>
                Add the following selector into the{" "}
                <strong>Dynamic elements</strong> field:
              </Text>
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
{`#infiniteoptions-container`}
              </Text>
            </Box>

            {/* STEP 3 */}
            <BlockStack gap="200">
              <Text variant="headingSm">
                3. Save Your Changes
              </Text>
              <Text>
                Click <strong>Save</strong> inside the Weglot dashboard.
              </Text>
            </BlockStack>

            {/* Success Message */}
            <Banner tone="success">
              You are all set! 🎉 Feel free to view your store
              under your translated language.
            </Banner>

            <Divider />

            {/* Navigation */}
            <InlineStack align="space-between">
              <Button variant="plain" icon={ChevronLeftIcon}>
                Previous — UpOrder
              </Button>

              <Button variant="plain" icon={ChevronRightIcon}>
                Next — Zipify Pages
              </Button>
            </InlineStack>

            {/* Footer */}
            <Box paddingBlockStart="400">
              <Text variant="bodySm" tone="subdued">
                Last updated 8 months ago
              </Text>
            </Box>

          </BlockStack>
        </Box>
      </Card>
    </Page>
  );
}