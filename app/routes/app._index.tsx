// app/routes/_index.jsx
import {
  Page,
  Layout,
  Card,
  Text,
  Button,
  Link,
  Icon,
  Box,
  InlineStack,
  BlockStack,
  TextField,
  Banner,
} from "@shopify/polaris";
import {
  ChevronRightIcon,
  XIcon,
  MagicIcon,
  CashDollarIcon,
  CodeIcon,
  CalendarIcon,
  ArrowRightIcon,
  SearchIcon,
  NoteIcon,
  DiscountIcon,
  PackageIcon,
  TransferIcon,
  LabelPrinterIcon,
  ImportIcon,
  SendIcon,
} from "@shopify/polaris-icons";
import { useState, useCallback } from "react";

export default function Dashboard() {
  const [checklistOpen, setChecklistOpen] = useState({
    install: true,
    build: false,
    preview: false,
  });

  const [yedricQuery, setYedricQuery] = useState("");
  const [isAsking, setIsAsking] = useState(false);
  const [showChecklist, setShowChecklist] = useState(true);

  const toggleChecklist = useCallback((key) => {
    setChecklistOpen((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const handleYedricSubmit = useCallback(() => {
    if (!yedricQuery.trim()) return;
    setIsAsking(true);
    console.log("Asking Yedric:", yedricQuery);
    // Simulate AI response
    setTimeout(() => setIsAsking(false), 1000);
  }, [yedricQuery]);

  const quickActions = [
    { label: "Add option to all products", action: () => setYedricQuery("Add option to all products") },
    { label: "Add option to specific product type", action: () => setYedricQuery("Add option to specific product type") },
    { label: "What else can Yedric do?", action: () => setYedricQuery("What else can you do?") },
  ];

  const moreActions = [
    { label: "Export orders with options to CSV", action: () => setYedricQuery("Export orders with options to CSV") },
    { label: "Add options to order notes", action: () => setYedricQuery("Add options to order notes") },
    { label: "Tag orders with custom option values", action: () => setYedricQuery("Tag orders with custom option values") },
  ];

  return (
    <Page title="Infinite Options Dashboard" divider>
      <Layout>
        {/* 1. Setup Checklist */}
        <Layout.Section>
          <Card>
            <BlockStack gap="400">
              <InlineStack align="space-between">
                <BlockStack gap="100">
                  <Text variant="headingMd" as="h2">
                    Setup Checklist
                  </Text>
                  <Text tone="subdued">You got this!</Text>
                </BlockStack>
                <Button
                  icon={XIcon}
                  variant="plain"
                  onClick={() => setShowChecklist(false)}
                  accessibilityLabel="Close checklist"
                />
              </InlineStack>

              <BlockStack gap="300">
                {/* Install Theme Block - Expanded */}
                <Box
                  background="bg-surface-secondary"
                  borderRadius="200"
                  padding="400"
                >
                  <BlockStack gap="300">
                    <button
                      onClick={() => toggleChecklist("install")}
                      style={{
                        background: "none",
                        border: "none",
                        padding: 0,
                        cursor: "pointer",
                        width: "100%",
                      }}
                    >
                      <InlineStack align="start" gap="300">
                        <Icon
                          source={checklistOpen.install ? ArrowRightIcon : ChevronRightIcon}
                          tone="subdued"
                        />
                        <Text fontWeight="medium">Install theme block</Text>
                      </InlineStack>
                    </button>

                    {checklistOpen.install && (
                      <BlockStack gap="400" paddingInlineStart="600">
                        <Text tone="subdued">
                          Add the Infinite Options block to your theme to complete the installation.
                        </Text>
                        <InlineStack gap="300" wrap>
                          <Button variant="primary">Install theme block</Button>
                          <Button variant="tertiary">Read help article</Button>
                          <Button variant="tertiary">Watch video</Button>
                        </InlineStack>
                      </BlockStack>
                    )}
                  </BlockStack>
                </Box>

                {/* Build Option Sets - Collapsed */}
                <Box
                  background="bg-surface"
                  borderWidth="025"
                  borderColor="border"
                  borderRadius="200"
                  padding="400"
                >
                  <button
                    onClick={() => toggleChecklist("build")}
                    style={{
                      background: "none",
                      border: "none",
                      padding: 0,
                      cursor: "pointer",
                      width: "100%",
                    }}
                  >
                    <InlineStack align="start" gap="300">
                      <Icon
                        source={checklistOpen.build ? ArrowRightIcon : ChevronRightIcon}
                        tone="subdued"
                      />
                      <Text fontWeight="medium">Build option sets</Text>
                    </InlineStack>
                  </button>

                  {checklistOpen.build && (
                    <BlockStack gap="400" paddingInlineStart="600" paddingBlockStart="400">
                      <Text tone="subdued">
                        Create your first option set to add to products.
                      </Text>
                      <Button variant="primary">Create option set</Button>
                    </BlockStack>
                  )}
                </Box>

                {/* Preview and Publish - Collapsed */}
                <Box
                  background="bg-surface"
                  borderWidth="025"
                  borderColor="border"
                  borderRadius="200"
                  padding="400"
                >
                  <button
                    onClick={() => toggleChecklist("preview")}
                    style={{
                      background: "none",
                      border: "none",
                      padding: 0,
                      cursor: "pointer",
                      width: "100%",
                    }}
                  >
                    <InlineStack align="start" gap="300">
                      <Icon
                        source={checklistOpen.preview ? ArrowRightIcon : ChevronRightIcon}
                        tone="subdued"
                      />
                      <Text fontWeight="medium">Preview and publish</Text>
                    </InlineStack>
                  </button>

                  {checklistOpen.preview && (
                    <BlockStack gap="400" paddingInlineStart="600" paddingBlockStart="400">
                      <Text tone="subdued">
                        Preview your options on a product page before going live.
                      </Text>
                      <Button variant="primary">Preview store</Button>
                    </BlockStack>
                  )}
                </Box>
              </BlockStack>
            </BlockStack>
          </Card>
        </Layout.Section>

        {/* 2. Ask Yedric - AI Search Interface */}
        <Layout.Section>
          <Card>
            <Box
              background="bg-surface-info"
              padding="400"
              borderRadius="200"
            >
              <BlockStack gap="400">
                <InlineStack align="space-between">
                  <BlockStack gap="100" alignment="center">
                    <InlineStack gap="200" align="center">
                      <Icon source={MagicIcon} tone="magic" />
                      <Text variant="headingMd" as="h2" tone="magic">
                        Ask Yedric
                      </Text>
                    </InlineStack>
                    <Text tone="subdued">
                      Just ask your AI assistant to help with all things Infinite Options.
                    </Text>
                  </BlockStack>
                  <Button
                    icon={XIcon}
                    variant="tertiary"
                    onClick={() => console.log("Close Yedric")}
                    accessibilityLabel="Close Yedric"
                  />
                </InlineStack>

                {/* Quick Action Buttons */}
                <BlockStack gap="300">
                  {quickActions.map((action, index) => (
                    <Button
                      key={index}
                      variant="tertiary"
                      fullWidth
                      textAlign="left"
                      icon={ChevronRightIcon}
                      onClick={action.action}
                    >
                      {action.label}
                    </Button>
                  ))}
                </BlockStack>

                {/* AI Search Input - Replacing the old button */}
                <Box
                  background="bg-surface"
                  borderWidth="025"
                  borderColor="border"
                  borderRadius="300"
                  padding="400"
                >
                  <BlockStack gap="400">
                    <TextField
                      label=""
                      placeholder="I can also help you export options, tag or export orders with options and more..."
                      value={yedricQuery}
                      onChange={setYedricQuery}
                      autoComplete="off"
                      connectedRight={
                        <Button 
                          icon={SendIcon}
                          variant="primary"
                          onClick={handleYedricSubmit}
                          loading={isAsking}
                          accessibilityLabel="Send message to Yedric"
                        />
                      }
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleYedricSubmit();
                      }}
                    />
                  </BlockStack>
                </Box>
              </BlockStack>
            </Box>
          </Card>
        </Layout.Section>

        {/* 3. Expert Install Service */}
        <Layout.Section>
          <Card>
            <BlockStack gap="400">
              <InlineStack align="space-between">
                <BlockStack gap="100">
                  <Text variant="headingMd" as="h2">
                    Expert Install Service
                  </Text>
                </BlockStack>
                <Button
                  icon={XIcon}
                  variant="tertiary"
                  onClick={() => console.log("Close expert service")}
                  accessibilityLabel="Close expert service"
                />
              </InlineStack>

              <InlineStack align="space-between" wrap>
                <BlockStack gap="400" style={{ flex: 1, minWidth: "300px" }}>
                  <Text tone="subdued">
                    Our Expert Install Service is what you're looking for. Just sit back, relax and know it's done right. <Text as="span" fontWeight="bold">$20 flat fee per theme.</Text> Satisfaction guaranteed or your money back.
                  </Text>
                  <Button variant="secondary">View details</Button>
                </BlockStack>
                
                <Box minWidth="100px">
                  <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="50" r="40" stroke="#e1e3e5" strokeWidth="2" fill="none"/>
                    <circle cx="50" cy="35" r="12" fill="#ffcc80"/>
                    <path d="M35 55 Q50 45 65 55 L65 75 Q50 85 35 75 Z" fill="#90caf9"/>
                    <rect x="42" y="60" width="16" height="12" rx="2" fill="#37474f"/>
                    <circle cx="50" cy="35" r="14" stroke="#5c5f62" strokeWidth="2" fill="none" strokeDasharray="4 2"/>
                    <circle cx="20" cy="30" r="4" fill="#90caf9"/>
                    <circle cx="80" cy="30" r="4" fill="#90caf9"/>
                    <circle cx="20" cy="70" r="4" fill="#90caf9"/>
                    <circle cx="80" cy="70" r="4" fill="#90caf9"/>
                  </svg>
                </Box>
              </InlineStack>
            </BlockStack>
          </Card>
        </Layout.Section>

        {/* 4. Advanced Infinite Options */}
        <Layout.Section>
          <Card>
            <BlockStack gap="400">
              <InlineStack align="space-between">
                <BlockStack gap="100">
                  <Text variant="headingMd" as="h2">
                    Advanced Infinite Options
                  </Text>
                  <Text tone="subdued">
                    Learn how to take your options above and beyond a simple form field.
                  </Text>
                </BlockStack>
                <Button
                  icon={XIcon}
                  variant="tertiary"
                  onClick={() => console.log("Close advanced options")}
                  accessibilityLabel="Close advanced options"
                />
              </InlineStack>

              <Layout>
                <Layout.Section oneThird>
                  <Card padding="400">
                    <BlockStack gap="400">
                      <InlineStack gap="300" align="start">
                        <Icon source={CashDollarIcon} tone="base" />
                        <Text fontWeight="semibold" as="h3">
                          Increase Product Price
                        </Text>
                      </InlineStack>
                      <Text tone="subdued" variant="bodySm">
                        Want to charge more for an option? This feature allows you to add an extra cost when an option is selected.
                      </Text>
                      <Button variant="secondary">Read doc</Button>
                    </BlockStack>
                  </Card>
                </Layout.Section>

                <Layout.Section oneThird>
                  <Card padding="400">
                    <BlockStack gap="400">
                      <InlineStack gap="300" align="start">
                        <Icon source={CodeIcon} tone="base" />
                        <Text fontWeight="semibold" as="h3">
                          Conditional Logic
                        </Text>
                      </InlineStack>
                      <Text tone="subdued" variant="bodySm">
                        Guide shoppers through the right choices by showing or hiding options based on their selections.
                      </Text>
                      <Button variant="secondary">Read doc</Button>
                    </BlockStack>
                  </Card>
                </Layout.Section>

                <Layout.Section oneThird>
                  <Card padding="400">
                    <BlockStack gap="400">
                      <InlineStack gap="300" align="start">
                        <Icon source={CalendarIcon} tone="base" />
                        <Text fontWeight="semibold" as="h3">
                          Date Picker Options
                        </Text>
                      </InlineStack>
                      <Text tone="subdued" variant="bodySm">
                        Need shoppers to choose a date? Add a calendar picker to your product page.
                      </Text>
                      <Button variant="secondary">Read doc</Button>
                    </BlockStack>
                  </Card>
                </Layout.Section>
              </Layout>
            </BlockStack>
          </Card>
        </Layout.Section>

        {/* 5. Do more with your options - Also with Search */}
        <Layout.Section>
          <Card>
            <Box
              background="bg-surface-info"
              padding="400"
              borderRadius="200"
            >
              <BlockStack gap="400">
                <InlineStack align="space-between">
                  <BlockStack gap="100" alignment="center">
                    <InlineStack gap="200" align="center">
                      <Icon source={MagicIcon} tone="magic" />
                      <Text variant="headingMd" as="h2" tone="magic">
                        Do more with your options
                      </Text>
                    </InlineStack>
                    <Text tone="subdued">Just ask Yedric...</Text>
                  </BlockStack>
                  <Button
                    icon={XIcon}
                    variant="tertiary"
                    onClick={() => console.log("Close do more")}
                    accessibilityLabel="Close do more"
                  />
                </InlineStack>

                {/* Quick Action Buttons */}
                <BlockStack gap="300">
                  {moreActions.map((action, index) => (
                    <Button
                      key={index}
                      variant="tertiary"
                      fullWidth
                      textAlign="left"
                      icon={ChevronRightIcon}
                      onClick={action.action}
                    >
                      {action.label}
                    </Button>
                  ))}
                </BlockStack>

                {/* AI Search Input */}
                <Box
                  background="bg-surface"
                  borderWidth="025"
                  borderColor="border"
                  borderRadius="300"
                  padding="400"
                >
                  <TextField
                    label=""
                    placeholder="Ask Yedric anything about your options..."
                    value={yedricQuery}
                    onChange={setYedricQuery}
                    autoComplete="off"
                    connectedRight={
                      <Button 
                        icon={SendIcon}
                        variant="primary"
                        onClick={handleYedricSubmit}
                        loading={isAsking}
                        accessibilityLabel="Send message to Yedric"
                      />
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleYedricSubmit();
                    }}
                  />
                </Box>
              </BlockStack>
            </Box>
          </Card>
        </Layout.Section>

        {/* 6. Automating Options */}
        <Layout.Section>
          <Card>
            <BlockStack gap="400">
              <InlineStack align="space-between">
                <BlockStack gap="100">
                  <Text variant="headingMd" as="h2">
                    Automating Options
                  </Text>
                  <Text tone="subdued">
                    Get our automation app,{" "}
                    <Link url="https://getmesa.com" external>
                      MESA
                    </Link>
                    . Use workflow templates to automate your product options with popular apps.
                  </Text>
                </BlockStack>
                <Button
                  icon={XIcon}
                  variant="tertiary"
                  onClick={() => console.log("Close automation")}
                  accessibilityLabel="Close automation"
                />
              </InlineStack>

              <Layout>
                <Layout.Section oneHalf>
                  <Card padding="500">
                    <BlockStack gap="400">
                      <InlineStack gap="300" align="start">
                        <Icon source={ImportIcon} tone="base" />
                        <Text fontWeight="semibold">
                          How to connect Shopify Orders to Google Sheets
                        </Text>
                      </InlineStack>
                      <Text tone="subdued" variant="bodySm">
                        We'll show you how to save order details from Shopify to a Google Sheets spreadsheet.
                      </Text>
                      <Button variant="secondary">Read the tutorial</Button>
                    </BlockStack>
                  </Card>
                </Layout.Section>

                <Layout.Section oneHalf>
                  <Card padding="500">
                    <BlockStack gap="400">
                      <InlineStack gap="300" align="start">
                        <Icon source={NoteIcon} tone="base" />
                        <Text fontWeight="semibold">
                          How to connect product options to order notes
                        </Text>
                      </InlineStack>
                      <Text tone="subdued" variant="bodySm">
                        Learn how to add line-item properties to your store's order notes section in a few quick steps.
                      </Text>
                      <Button variant="secondary">Read the tutorial</Button>
                    </BlockStack>
                  </Card>
                </Layout.Section>

                <Layout.Section oneHalf>
                  <Card padding="500">
                    <BlockStack gap="400">
                      <InlineStack gap="300" align="start">
                        <Icon source={DiscountIcon} tone="base" />
                        <Text fontWeight="semibold">
                          Automatically add Shopify tags to products & more
                        </Text>
                      </InlineStack>
                      <Text tone="subdued" variant="bodySm">
                        Learn how to define auto-tagging to happen in Shopify so you can keep your business data organized.
                      </Text>
                      <Button variant="secondary">Read the tutorial</Button>
                    </BlockStack>
                  </Card>
                </Layout.Section>

                <Layout.Section oneHalf>
                  <Card padding="500">
                    <BlockStack gap="400">
                      <InlineStack gap="300" align="start">
                        <Icon source={PackageIcon} tone="base" />
                        <Text fontWeight="semibold">
                          How to offer a "Free Gift With Purchase" promo
                        </Text>
                      </InlineStack>
                      <Text tone="subdued" variant="bodySm">
                        Learn how to offer a Free Gift With Purchase promotion. Learn which approach is best for your business.
                      </Text>
                      <Button variant="secondary">Read the tutorial</Button>
                    </BlockStack>
                  </Card>
                </Layout.Section>

                <Layout.Section oneHalf>
                  <Card padding="500">
                    <BlockStack gap="400">
                      <InlineStack gap="300" align="start">
                        <Icon source={TransferIcon} tone="base" />
                        <Text fontWeight="semibold">
                          How to send orders to another Shopify Store
                        </Text>
                      </InlineStack>
                      <Text tone="subdued" variant="bodySm">
                        Learn how to sync a Shopify order to another Shopify store with this simple workflow.
                      </Text>
                      <Button variant="secondary">Read the tutorial</Button>
                    </BlockStack>
                  </Card>
                </Layout.Section>

                <Layout.Section oneHalf>
                  <Card padding="500">
                    <BlockStack gap="400">
                      <InlineStack gap="300" align="start">
                        <Icon source={LabelPrinterIcon} tone="base" />
                        <Text fontWeight="semibold">
                          Tag Shopify Orders Using Line Item Properties
                        </Text>
                      </InlineStack>
                      <Text tone="subdued" variant="bodySm">
                        Learn how to tag orders with line item to automate fulfillment and personalize workflows.
                      </Text>
                      <Button variant="secondary">Read the tutorial</Button>
                    </BlockStack>
                  </Card>
                </Layout.Section>
              </Layout>
            </BlockStack>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}