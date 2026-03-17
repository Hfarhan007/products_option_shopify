import React from 'react';
import {
  Page,
  Layout,
  Text,
  BlockStack,
  Box,
  InlineStack,
  Badge,
  Banner,
  Divider,
  Button,
  Card,
  Icon,
  Tooltip
} from "@shopify/polaris";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  InfoIcon,
  AlertTriangleIcon,
  ExternalIcon
} from "@shopify/polaris-icons";


export default function UploaderyDocs() {
  return (
      <Box background="bg-subdued" padding="600">
        <Box maxWidth="" minWidth="0">
        <Page
          title="Create Option Set"
          subtitle="Conditional Logic"
        >

        {/* Main Content Card */}
        <Card padding="0">
          <Box padding="600">
            <BlockStack gap="500">

              {/* Top Label */}
              <Text variant="bodySm" tone="subdued" fontWeight="semibold">
                CONDITIONAL LOGIC
              </Text>

              {/* Main Title */}
              <Text variant="heading2xl" as="h1">
                Uploadery
              </Text>

              {/* Section Heading */}
              <Text variant="headingLg" as="h2">
                Show or hide Uploadery fields based on Infinite Option selections
              </Text>

              {/* Description */}
              <Text variant="bodyMd" as="p">
                You can use{' '}
                <Text as="span" variant="bodyMd" fontWeight="semibold">
                  Uploadery
                </Text>{' '}
                along with{' '}
                <Text as="span" variant="bodyMd" fontWeight="semibold">
                  Infinite Options
                </Text>{' '}
                to show or hide upload fields based on an Infinite Option's selection. Follow the instructions below to set this up.
              </Text>

              {/* Note Banner */}
              <Banner tone="info">
                <Text variant="bodyMd">
                  Before proceeding, please have{' '}
                  <Text as="span" variant="bodyMd" fontWeight="semibold" tone="emphasis">
                    Infinite Options
                  </Text>{' '}
                  and{' '}
                  <Text as="span" variant="bodyMd" fontWeight="semibold" tone="emphasis">
                    Uploadery
                  </Text>{' '}
                  currently installed on your store.
                </Text>
              </Banner>

              <Divider />

              {/* Step 1 */}
              <BlockStack gap="300">
                <Text variant="headingSm" as="h3">
                  1. Create an Upload Set
                </Text>
                <Text variant="bodyMd" as="p">
                  On the Uploadery app dashboard, in the{' '}
                  <Text as="span" variant="bodyMd" fontWeight="semibold">
                    Option Sets
                  </Text>{' '}
                  tab, create an upload set that you want to conditionally show or hide based on an option from Infinite Options. If you would like to use an existing upload set, that will work as well.
                </Text>
                <Text variant="bodyMd" as="p">
                  Make sure to assign the Option Set to Infinite Options by selecting{' '}
                  <Text as="span" variant="bodyMd" fontWeight="semibold">
                    Show for Infinite Options
                  </Text>{' '}
                  or else Infinite Options won't be able to locate your Option Set from Uploadery.
                </Text>
              </BlockStack>

              {/* Screenshot 1 - Option Set Configuration */}
              <Box
                padding="400"
                background="bg-surface"
                borderRadius="300"
                borderColor="border"
                borderWidth="025"
              >
                <img
                  src="/images/gempages.jpeg"
                  alt="Option Set Configuration showing Show for Infinite Options dropdown and Field Name input"
                  style={{ 
                    width: "100%", 
                    borderRadius: "8px",
                    border: "1px solid var(--p-border-subdued)"
                  }}
                />
                <Box paddingBlockStart="300">
                  <Text variant="bodySm" tone="subdued" alignment="center">
                    Configure Option Set to show for Infinite Options
                  </Text>
                </Box>
              </Box>

              {/* Step 2 */}
              <BlockStack gap="300">
                <Text variant="headingSm" as="h3">
                  2. Add a descriptive Label
                </Text>
                <Text variant="bodyMd" as="p">
                  Add a descriptive{' '}
                  <Text as="span" variant="bodyMd" fontWeight="semibold">
                    Label
                  </Text>{' '}
                  suggesting customers can upload their own file.
                </Text>
              </BlockStack>

              {/* Step 3 */}
              <BlockStack gap="300">
                <Text variant="headingSm" as="h3">
                  3. Change the Field Name
                </Text>
                <Text variant="bodyMd" as="p">
                  Change the{' '}
                  <Text as="span" variant="bodyMd" fontWeight="semibold">
                    Field Name
                  </Text>{' '}
                  value from uploadery_1 to something more descriptive. Be sure to keep the Field Name values unique, as they will overwrite each other if they match. Then, click on{' '}
                  <Text as="span" variant="bodyMd" fontWeight="semibold">
                    Save Changes
                  </Text>.
                </Text>
              </BlockStack>

              {/* Step 4 */}
              <BlockStack gap="300">
                <Text variant="headingSm" as="h3">
                  4. Click on Apps
                </Text>
                <Text variant="bodyMd" as="p">
                  Click on{' '}
                  <Text as="span" variant="bodyMd" fontWeight="semibold">
                    Apps
                  </Text>{' '}
                  in the left sidebar of your Shopify admin.
                </Text>
              </BlockStack>

              {/* Step 5 */}
              <BlockStack gap="300">
                <Text variant="headingSm" as="h3">
                  5. Navigate to Infinite Options
                </Text>
                <Text variant="bodyMd" as="p">
                  Navigate into the{' '}
                  <Text as="span" variant="bodyMd" fontWeight="semibold">
                    Infinite Options
                  </Text>{' '}
                  app dashboard and create an Option Set (if you haven't done so already). Repeat steps 2 and 3. Make sure to{' '}
                  <Text as="span" variant="bodyMd" fontWeight="semibold">
                    assign the Option Set
                  </Text>{' '}
                  to any products that apply.
                </Text>
              </BlockStack>

              {/* Warning Banner */}
              <Banner tone="warning">
                <Text variant="bodyMd">
                  Please make sure to only create one Option Set on Infinite Options for the specified products with Uploadery involved. Creating multiple option sets while integrating with Uploadery will not work.
                </Text>
              </Banner>

              {/* Step 6 */}
              <BlockStack gap="300">
                <Text variant="headingSm" as="h3">
                  6. Import from Uploadery
                </Text>
                <Text variant="bodyMd" as="p">
                  When you are ready to add the upload field from Uploadery into the Option Set, click on the{' '}
                  <Text as="span" variant="bodyMd" fontWeight="semibold">
                    Import from Uploadery
                  </Text>{' '}
                  button.
                </Text>
              </BlockStack>

              {/* Screenshot 2 - Import Button */}
              <Box
                padding="400"
                background="bg-surface"
                borderRadius="300"
                borderColor="border"
                borderWidth="025"
              >
                <img
                  src="/images/image.jpeg"
                  alt="Import from Uploadery button location"
                  style={{ 
                    width: "100%", 
                    borderRadius: "8px",
                    border: "1px solid var(--p-border-subdued)"
                  }}
                />
                <Box paddingBlockStart="300">
                  <Text variant="bodySm" tone="subdued" alignment="center">
                    Click Import from Uploadery to add upload fields
                  </Text>
                </Box>
              </Box>

              {/* Step 7 */}
              <BlockStack gap="300">
                <Text variant="headingSm" as="h3">
                  7. Select your desired upload field
                </Text>
                <Text variant="bodyMd" as="p">
                  Select the upload field that you want to import into this Option Set.
                </Text>
              </BlockStack>

              {/* Screenshot 3 - Uploadery Option Sets Modal */}
              <Box
                padding="400"
                background="bg-surface"
                borderRadius="300"
                borderColor="border"
                borderWidth="025"
              >
                <img
                  src="/images/uploadery.avif"
                  alt="Uploadery Option Sets selection modal"
                  style={{ 
                    width: "100%", 
                    borderRadius: "8px",
                    border: "1px solid var(--p-border-subdued)"
                  }}
                />
                <Box paddingBlockStart="300">
                  <Text variant="bodySm" tone="subdued" alignment="center">
                    Select your upload field from the modal
                  </Text>
                </Box>
              </Box>

              {/* Info Note */}
              <Banner tone="info">
                <Text variant="bodyMd">
                  You will not be able to edit the Upload Field on Infinite Options, but if you need to make any adjustments, you can head back to the Uploadery dashboard.
                </Text>
              </Banner>

              {/* Step 8 */}
              <BlockStack gap="300">
                <Text variant="headingSm" as="h3">
                  8. Create a new conditional rule
                </Text>
                <Text variant="bodyMd" as="p">
                  Click to{' '}
                  <Text as="span" variant="bodyMd" fontWeight="semibold">
                    Create a new conditional rule
                  </Text>{' '}
                  in the newly imported upload field.
                </Text>
              </BlockStack>

              {/* Screenshot 4 - Conditional Logic */}
              <Box
                padding="400"
                background="bg-surface"
                borderRadius="300"
                borderColor="border"
                borderWidth="025"
              >
                <img
                  src="/images/weglot.avif"
                  alt="Create a new conditional rule interface"
                  style={{ 
                    width: "100%", 
                    borderRadius: "8px",
                    border: "1px solid var(--p-border-subdued)"
                  }}
                />
                <Box paddingBlockStart="300">
                  <Text variant="bodySm" tone="subdued" alignment="center">
                    Configure conditional logic rules
                  </Text>
                </Box>
              </Box>

              {/* Step 9 */}
              <BlockStack gap="300">
                <Text variant="headingSm" as="h3">
                  9. Create your conditional rule
                </Text>
                <Text variant="bodyMd" as="p">
                  You'll then want to create your desired{' '}
                  <Text as="span" variant="bodyMd" fontWeight="semibold" tone="text-info-strong">
                    conditional rule
                  </Text>.
                </Text>
              </BlockStack>

              {/* Step 10 */}
              <BlockStack gap="300">
                <Text variant="headingSm" as="h3">
                  10. Save your changes
                </Text>
                <Text variant="bodyMd" as="p">
                  Save your changes. Now the upload field will show or hide based on the option selection! 🎉
                </Text>
              </BlockStack>

              {/* Final Note */}
              <Banner tone="info">
                <Text variant="bodyMd">
                  <Text as="span" fontWeight="semibold">Note:</Text> Previewing the option set from the Infinite Options dashboard will not show this conditional logic property. To avoid this, simply view the product as if you were a customer, without using the Preview feature.
                </Text>
              </Banner>

              <Divider />

              {/* Bottom Navigation */}
              <Box paddingBlockStart="400">
                <InlineStack align="space-between" blockAlign="center">
                  <Button 
                    variant="plain" 
                    icon={ChevronLeftIcon}
                    textAlign="left"
                  >
                    <BlockStack gap="050">
                      <Text variant="bodySm" tone="subdued">← Previous</Text>
                      <Text variant="bodyMd" fontWeight="semibold">Conditional Logic</Text>
                    </BlockStack>
                  </Button>
                  
                  <Button 
                    variant="plain" 
                    icon={ChevronRightIcon}
                    textAlign="right"
                  >
                    <BlockStack gap="050" inlineAlign="end">
                      <Text variant="bodySm" tone="subdued">Next →</Text>
                      <Text variant="bodyMd" fontWeight="semibold">Dropdown menus</Text>
                    </BlockStack>
                  </Button>
                </InlineStack>
              </Box>

            </BlockStack>
          </Box>
        </Card>

        {/* Footer */}
        <Box paddingBlockStart="600" paddingBlockEnd="400">
          <Text variant="bodySm" tone="subdued" alignment="center">
            © 2024 Uploadery Documentation. All rights reserved.
          </Text>
        </Box>
         </Page>
      </Box>
    </Box>
  );
}