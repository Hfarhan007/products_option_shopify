import React from "react";
import {
  Page,
  Card,
  Text,
  BlockStack,
  Box,
  InlineStack,
  Button,
  Link,
} from "@shopify/polaris";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@shopify/polaris-icons";

export default function UpOrderIntegration() {
  return (
    <Page title="UpOrder" subtitle="INTEGRATIONS">
      <Card>
        <Box padding="600">
          <BlockStack gap="500">

            {/* Description */}
            <Text variant="bodyLg">
              If you are using{" "}
              <Link
                url="https://apps.shopify.com/uporder"
                external
              >
                UpOrder Email Templates by Pantastic
              </Link>
              , then good news! Infinite Options and UpOrder
              (formerly known as Spently) work together, and there
              is no setup process needed.
            </Text>

            <Text variant="bodyLg">
              With UpOrder, you can choose from email notification
              template themes that already support our app. 🎉
            </Text>

            {/* Navigation */}
            <InlineStack align="space-between" paddingBlockStart="400">
              <Button variant="plain" icon={ChevronLeftIcon}>
                Previous — Replo Page Builder
              </Button>

              <Button variant="plain" icon={ChevronRightIcon}>
                Next — Weglot
              </Button>
            </InlineStack>

            {/* Footer */}
            <Box paddingBlockStart="400">
              <Text variant="bodySm" tone="subdued">
                Last updated 11 months ago
              </Text>
            </Box>

          </BlockStack>
        </Box>
      </Card>
    </Page>
  );
}