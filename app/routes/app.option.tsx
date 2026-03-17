import {
  Page,
  Layout,
  Card,
  Modal,
  Text,
  TextField,
  Select,
  Button,
  Box,
  BlockStack,
  InlineStack,
  Badge,
  Icon,
  ResourceList,
  ResourceItem,
  Avatar,
  Checkbox,
  RadioButton,
  Banner,
  Tabs,
} from "@shopify/polaris";

import {
  PlusMinor,
  DeleteMinor,
  ChevronDownMinor,
  ChevronUpMinor,
  ImageIcon,
} from "@shopify/polaris-icons";

import { useAppBridge } from "@shopify/app-bridge-react";
import { useState, useCallback } from "react";
import { useSubmit  } from "@remix-run/react";
import { redirect } from "@remix-run/node";
import prisma from "../db.server";
import { authenticate } from "../shopify.server";
import { useNavigate } from "@remix-run/react";

/* ================= ACTION ================= */

export async function action({ request }) {
  const { session } = await authenticate.admin(request);
  const formData = await request.formData();

  const labelProduct = formData.get("labelProduct");
  const labelCart = formData.get("labelCart");
  const inputType = formData.get("inputType");
  const productIds = formData.getAll("productIds");
  const productType = formData.get("productType");

  // Convert productIds to array (they're already strings from formData)
  const selectedProductsArray = productIds.length > 0 ? productIds : [];

  await prisma.optionSet.create({
    data: {
      shop: session.shop,
      name: labelProduct,
      productType: productType || null,
      // selectedProducts is on OptionField, not OptionSet
      // So we don't include it here
      sets: {
        create: {
          labelProduct,
          labelCart,
          inputType,
          sortOrder: 0,
          // selectedProducts goes here if you want it per field
          selectedProducts: selectedProductsArray,
        },
      },
    },
  });

  return redirect("/app/options");
}

/* ================= COMPONENT ================= */

export default function OptionWizardPage() {
  const app = useAppBridge();
  const submit = useSubmit();

  const [open, setOpen] = useState(true);
  const [step, setStep] = useState(1);
  const [activeTab, setActiveTab] = useState(0); // 0=all, 1=select, 2=type

  const [selectedProducts, setSelectedProducts] = useState([]);
  const [selectedType, setSelectedType] = useState("");
  const [sameAsProduct, setSameAsProduct] = useState(true);
const navigate = useNavigate();
  const [labelProduct, setLabelProduct] = useState("");
  const [labelCart, setLabelCart] = useState("");
  const [inputType, setInputType] = useState("text");

  const productTypes = ["accessories", "snowboard", "footwear", "apparel"];

  const inputOptions = [
    { label: "Text", value: "text" },
    { label: "Textarea", value: "textarea" },
    { label: "Select", value: "select" },
    { label: "Radio", value: "radio" },
    { label: "Checkbox", value: "checkbox" },
    { label: "Date", value: "date" },
  ];

  // Calculate total steps based on active tab
  const getTotalSteps = () => {
    if (activeTab === 2) return 4; // Type tab has 4 steps
    return 3; // All and Select tabs have 3 steps
  };

  // Calculate current display step
  const getDisplayStep = () => {
    const total = getTotalSteps();
    if (activeTab === 2) {
      // Type tab: Step 1 = type select, Steps 2-4 = label, cart, input
      return step;
    }
    // All and Select tabs: Steps 1-3 = label, cart, input
    return step;
  };

  // Check if current step is cart step (hide preview, show cart preview)
  const isCartStep = () => {
    if (activeTab === 2) {
      return step === 3; // Type tab: step 3 is cart
    }
    return step === 2; // Other tabs: step 2 is cart
  };

  // Check if we should show right panel preview
  const shouldShowPreview = () => {
    // Hide preview on type selection step (step 1 of type tab)
    if (activeTab === 2 && step === 1) return false;
    // Hide preview on cart step (we show cart preview in main area)
    if (isCartStep()) return false;
    return true;
  };

  // Get preview title
  const getPreviewTitle = () => {
    if (isCartStep()) return "Cart";
    return "Product Preview";
  };

  /* ================= PRODUCT PICKER ================= */

  const openProductPicker = useCallback(async () => {
    const result = await app.resourcePicker({
      type: "product",
      multiple: true,
      action: "select",
    });
    if (result && result.length > 0) {
      setSelectedProducts(result);
    }
  }, [app]);

  const removeProduct = useCallback((productId) => {
    setSelectedProducts((prev) => prev.filter((p) => p.id !== productId));
  }, []);

  /* ================= WIZARD NAVIGATION ================= */

  const handleNext = useCallback(() => {
    const totalSteps = getTotalSteps();

    // Validation for type tab step 1
    if (activeTab === 2 && step === 1 && !selectedType) {
      app.toast.show("Please select a product type");
      return;
    }

    if (step < totalSteps) {
      setStep((s) => s + 1);
    } else {
      handleSave();
    }
  }, [step, activeTab, selectedType, app]);

  const handleBack = useCallback(() => {
    if (step > 1) setStep((s) => s - 1);
  }, [step]);

  const handleSave = useCallback(() => {
    const formData = new FormData();

    formData.append("labelProduct", labelProduct);
    formData.append(
      "labelCart",
      sameAsProduct ? labelProduct : labelCart
    );
    formData.append("inputType", inputType);
    formData.append("productType", selectedType);

    // Only add product IDs if "select products" tab
    if (activeTab === 1) {
      selectedProducts.forEach((p) => {
        formData.append("productIds", p.id);
      });
    }

    submit(formData, { method: "post" });
  }, [
    labelProduct,
    labelCart,
    sameAsProduct,
    inputType,
    selectedType,
    selectedProducts,
    activeTab,
    submit,
  ]);

  const handleTabChange = useCallback(
    (selectedTabIndex) => {
      setActiveTab(selectedTabIndex);
      setStep(1);

      if (selectedTabIndex === 1) {
        // Select products tab
        openProductPicker();
      }
    },
    [openProductPicker]
  );

  /* ================= RENDER HELPERS ================= */

  // Render content based on current step and tab
  const renderContent = () => {
    const totalSteps = getTotalSteps();

    // TYPE TAB - STEP 1: Select product type
    if (activeTab === 2 && step === 1) {
      return (
        <BlockStack gap="400">
          <Text variant="headingMd">
            Select a product type to add options to.
          </Text>
          <BlockStack gap="300">
            {productTypes.map((type) => (
              <RadioButton
                key={type}
                label={type}
                checked={selectedType === type}
                onChange={() => setSelectedType(type)}
                id={`type-${type}`}
                name="productType"
              />
            ))}
          </BlockStack>
        </BlockStack>
      );
    }

    // STEP 1 (All/Select tabs) OR STEP 2 (Type tab): Label Product
    const isLabelProductStep = 
      (activeTab !== 2 && step === 1) || 
      (activeTab === 2 && step === 2);

    if (isLabelProductStep) {
      return (
        <BlockStack gap="400">
          <Text variant="headingMd">
            What should the label for this option be on the product listing?
          </Text>
          <TextField
            label="Label on Product"
            value={labelProduct}
            onChange={setLabelProduct}
            autoComplete="off"
            helpText="This is the name of the option that appears on the product page as an option a customer can select. It should describe the option to shoppers — like material, color, gift wrapping, etc."
          />
        </BlockStack>
      );
    }

    // STEP 2 (All/Select tabs) OR STEP 3 (Type tab): Label Cart
    const isLabelCartStep = 
      (activeTab !== 2 && step === 2) || 
      (activeTab === 2 && step === 3);

    if (isLabelCartStep) {
      return (
        <BlockStack gap="400">
          <Text variant="headingMd">
            What should the label for this option be on the cart page?
          </Text>
          <TextField
            label="Label on Cart"
            value={sameAsProduct ? labelProduct : labelCart}
            onChange={(val) => {
              setLabelCart(val);
              setSameAsProduct(false);
            }}
            disabled={sameAsProduct}
            autoComplete="off"
          />
          <Checkbox
            label="Same as Label on Product"
            checked={sameAsProduct}
            onChange={setSameAsProduct}
          />
          <Box
            background="bg-surface-secondary"
            padding="400"
            borderRadius="200"
          >
            <Text variant="bodySm" tone="subdued">
              This is the name of the option that appears on the cart summary
              screen, checkout, and order details page that describes the option
              a customer has selected. We recommend making this value unique for
              all of your options.
            </Text>
          </Box>

          {/* Selected Products Display for Select tab */}
          {activeTab === 1 && (
            <Box paddingBlock="400">
              <Text variant="headingSm" as="h3">
                Selected Products
              </Text>
              <Box paddingBlock="300">
                {selectedProducts.length === 0 ? (
                  <Button onClick={openProductPicker}>
                    Select products
                  </Button>
                ) : (
                  <BlockStack gap="300">
                    <ResourceList
                      resourceName={{
                        singular: "product",
                        plural: "products",
                      }}
                      items={selectedProducts}
                      renderItem={(product) => {
                        const { id, title, images, variants } = product;
                        const media = images?.[0]?.originalSrc;
                        const price = variants?.[0]?.price;

                        return (
                          <ResourceItem
                            id={id}
                            media={
                              media ? (
                                <Avatar
                                  customer
                                  size="md"
                                  name={title}
                                  source={media}
                                />
                              ) : (
                                <Icon source={ImageIcon} color="base" />
                              )
                            }
                            shortcutActions={[
                              {
                                content: "Remove",
                                accessibilityLabel: "Remove product",
                                onAction: () => removeProduct(id),
                              },
                            ]}
                          >
                            <Text variant="bodyMd" fontWeight="bold" as="h3">
                              {title}
                            </Text>
                            {price && (
                              <Text variant="bodySm" tone="subdued">
                                ${price}
                              </Text>
                            )}
                          </ResourceItem>
                        );
                      }}
                    />
                    <Button onClick={openProductPicker}>
                      Add more products
                    </Button>
                  </BlockStack>
                )}
              </Box>
            </Box>
          )}

          {/* Cart Preview in main area for cart step */}
          <Box paddingBlock="400">
            <Text variant="headingSm" as="h3" tone="subdued">
              Cart Preview
            </Text>
            <BlockStack gap="300">
              {/* Cart Item 1 */}
              <Box
                background="bg-surface"
                border="base"
                borderRadius="200"
                padding="400"
              >
                <InlineStack gap="300" align="start">
                  <Box
                    background="bg-surface-secondary"
                    borderRadius="100"
                    width="64px"
                    height="64px"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                  >
                    <Icon source={ImageIcon} color="subdued" />
                  </Box>
                  <BlockStack gap="100">
                    <Text variant="bodyMd" fontWeight="medium">
                      Product Name
                    </Text>
                    <Text variant="bodySm">
                      <span
                        style={{
                          color: "var(--p-color-text-success)",
                          fontWeight: 600,
                        }}
                      >
                        {sameAsProduct
                          ? labelProduct || "Option"
                          : labelCart || "Option"}
                        :
                      </span>{" "}
                      Value
                    </Text>
                  </BlockStack>
                </InlineStack>
                <Box paddingBlock="300">
                  <InlineStack gap="200" align="end" blockAlign="center">
                    <Text variant="bodySm" tone="subdued" fontWeight="medium">
                      QTY
                    </Text>
                    <InlineStack gap="0">
                      <Button size="slim" disabled>
                        -
                      </Button>
                      <Box
                        padding="200"
                        minWidth="32px"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                      >
                        <Text variant="bodyMd">1</Text>
                      </Box>
                      <Button size="slim" disabled>
                        +
                      </Button>
                    </InlineStack>
                  </InlineStack>
                </Box>
              </Box>

              {/* Cart Item 2 */}
              <Box
                background="bg-surface"
                border="base"
                borderRadius="200"
                padding="400"
              >
                <InlineStack gap="300" align="start">
                  <Box
                    background="bg-surface-secondary"
                    borderRadius="100"
                    width="64px"
                    height="64px"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                  >
                    <Icon source={ImageIcon} color="subdued" />
                  </Box>
                  <BlockStack gap="100">
                    <Text variant="bodyMd" fontWeight="medium">
                      Product Name
                    </Text>
                    <Text variant="bodySm">
                      <span
                        style={{
                          color: "var(--p-color-text-success)",
                          fontWeight: 600,
                        }}
                      >
                        {sameAsProduct
                          ? labelProduct || "Option"
                          : labelCart || "Option"}
                        :
                      </span>{" "}
                      Value
                    </Text>
                  </BlockStack>
                </InlineStack>
                <Box paddingBlock="300">
                  <InlineStack gap="200" align="end" blockAlign="center">
                    <Text variant="bodySm" tone="subdued" fontWeight="medium">
                      QTY
                    </Text>
                    <InlineStack gap="0">
                      <Button size="slim" disabled>
                        -
                      </Button>
                      <Box
                        padding="200"
                        minWidth="32px"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                      >
                        <Text variant="bodyMd">1</Text>
                      </Box>
                      <Button size="slim" disabled>
                        +
                      </Button>
                    </InlineStack>
                  </InlineStack>
                </Box>
              </Box>
            </BlockStack>
          </Box>
        </BlockStack>
      );
    }

    // STEP 3 (All/Select tabs) OR STEP 4 (Type tab): Input Type
    const isInputTypeStep = 
      (activeTab !== 2 && step === 3) || 
      (activeTab === 2 && step === 4);

    if (isInputTypeStep) {
      return (
        <BlockStack gap="400">
          <Text variant="headingMd">Choose the input type</Text>
          <Select
            label="Input Type"
            options={inputOptions}
            value={inputType}
            onChange={setInputType}
          />
          <Banner tone="info" title="Input Type Preview">
            <Text variant="bodySm">
              This will determine how customers interact with this option on the
              product page.
            </Text>
          </Banner>
        </BlockStack>
      );
    }

    return null;
  };

  // Render right side preview
  const renderPreview = () => {
    if (!shouldShowPreview()) return null;

    const isCartStepValue = isCartStep();
    const displayLabel = isCartStepValue
      ? sameAsProduct
        ? labelProduct || "Option"
        : labelCart || "Option"
      : labelProduct || "Label on Product";

    return (
      <div style={{ width: "320px" }}>
        <Card>
          <Box padding="500">
            <BlockStack gap="400">
              <Text variant="headingSm" tone="subdued" fontWeight="medium">
                {getPreviewTitle()}
              </Text>

              {/* Product Preview Card */}
              <Box
                background="bg-surface"
                border="base"
                borderRadius="200"
                padding="400"
              >
                {/* Product Image Placeholder */}
                <Box
                  background="bg-surface-secondary"
                  borderRadius="100"
                  minHeight="160px"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                >
                  <Icon source={ImageIcon} color="subdued" />
                </Box>

                <Box paddingBlock="300">
                  <Text variant="headingMd" as="h3">
                    Product Name
                  </Text>
                </Box>

                {/* Option Label */}
                <BlockStack gap="200">
                  <Text variant="headingSm" tone="success" fontWeight="semibold">
                    {displayLabel}
                    {isCartStepValue ? ":" : ""}
                  </Text>

                  {!isCartStepValue ? (
                    <Select
                      options={[{ label: "Option", value: "option" }]}
                      value="option"
                      disabled
                    />
                  ) : (
                    <Text variant="bodyMd" tone="subdued">
                      Value
                    </Text>
                  )}

                  <Button disabled fullWidth>
                    {isCartStepValue ? "Quantity: 1" : "Add to Cart"}
                  </Button>
                </BlockStack>
              </Box>
            </BlockStack>
          </Box>
        </Card>
      </div>
    );
  };

  /* ================= RENDER ================= */

  const tabs = [
    { id: "all", content: "Add to all products" },
    { id: "select", content: "Add to select products" },
    { id: "type", content: "Add to a specific type" },
  ];

  return (
    <Page title="Option Sets">
      <Card padding="0">
        <div style={{ marginBottom: "12px" }}>
          <InlineStack align="stretch">
     
             {/* LEFT SIDE - VIDEO THUMB */}
             <div
               style={{
                 width: 240,
                 minHeight: 160,
                 background:
                   "linear-gradient(135deg, #d61f69 0%, #a3165a 100%)",
                 position: "relative",
                 display: "flex",
                 alignItems: "center",
                 justifyContent: "center",
                 borderTopLeftRadius: 12,
                 borderBottomLeftRadius: 12,
                 overflow: "hidden",
               }}
             >
               {/* YouTube Thumbnail */}
               <img
                 src="https://img.youtube.com/vi/WVFyJyFzhl0/maxresdefault.jpg"
                 alt="Getting Started"
                 style={{
                   position: "absolute",
                   width: "100%",
                   height: "100%",
                   objectFit: "cover",
                   opacity: 0.4,
                 }}
               />
     
               {/* Play Button */}
                   <a
                     href="https://www.youtube.com/watch?v=WVFyJyFzhl0"
                     target="_blank"
                     rel="noopener noreferrer"
                     style={{
                       background: "white",
                       borderRadius: "50%",
                       width: 48,
                       height: 48,
                       display: "flex",
                       alignItems: "center",
                       justifyContent: "center",
                       boxShadow: "0 4px 15px rgba(0,0,0,0.25)",
                       zIndex: 2,
                       textDecoration: "none",
                     }}
                   >
                     <span style={{ 
                       fontSize: 20, 
                       marginLeft: 4,
                       color: "#202223",
                       fontWeight: "bold"
                     }}>
                       ▶
                     </span>
                   </a>
     
               {/* Duration */}
               <div
                 style={{
                   position: "absolute",
                   bottom: 12,
                   left: 12,
                   color: "white",
                   fontWeight: 600,
                   fontSize: 14,
                   zIndex: 2,
                 }}
               >
                 0:35
               </div>
             </div>
     
             {/* RIGHT SIDE - CONTENT */}
             <Box padding="500" style={{ flex: 1, padding: "12px" }}>
               <BlockStack gap="300">
     
                 <Text as="h2" variant="headingMd">
                   Don't forget to add the Infinite Options block to your theme!
                 </Text>
     
                 <Text as="p" variant="bodyMd" tone="subdued">
                   To display your options, you need to add the Infinite
                   Options Fields block in the theme editor.
                 </Text>
               <div  style={{
                     justifyContent: "flex-start",
                   }}>
                 <Button
                   url="#"
                   target="_blank"
                   variant="plain"
                   style={{
                     justifyContent: "flex-start",
                   }}
                 >
                   Install theme block
                 </Button>
                   </div>
               </BlockStack>
             </Box>
     
           </InlineStack>
           </div>
          </Card>
       <Layout>
        <Layout.Section>
          <Card>
            <Box padding="800">
              <BlockStack gap="400" align="center" inlineAlign="center">
                <Text variant="headingLg" as="h2" fontWeight="semibold">
                  Let's get started
                </Text>
                <Text variant="bodyMd" tone="subdued">
                  Create and manage your collection of option sets for your products.
                </Text>
                <InlineStack gap="300" paddingBlock="400">
                 <Button variant="primary" onClick={() => setOpen(true)}>
                    Launch Wizard
                  </Button>
                 <Button
                  variant="primary"
                  onClick={() => navigate("/app/options/new")}
                >
                  Create Option Set
                </Button>
                </InlineStack>
              </BlockStack>
            </Box>
          </Card>
        </Layout.Section>
      </Layout>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Setup your field"
        primaryAction={{
          content: step === getTotalSteps() ? "Save" : "Next",
          onAction: handleNext,
        }}
        secondaryActions={
          step > 1 ? [{ content: "Back", onAction: handleBack }] : []
        }
        size="large"
      >
        <Modal.Section>
          {/* ===== Tabs ===== */}
          <Tabs tabs={tabs} selected={activeTab} onSelect={handleTabChange} />

          <Box paddingBlock="600">
            {/* ===== Step Header ===== */}
            <InlineStack align="space-between" blockAlign="center">
              <Text variant="headingSm" tone="subdued">
                Step {getDisplayStep()} of {getTotalSteps()}
              </Text>

              {activeTab === 2 && selectedType && (
                <Badge tone="info">
                  {selectedType} • 14 matches
                </Badge>
              )}
            </InlineStack>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: shouldShowPreview()
                  ? "1fr 320px"
                  : "1fr",
                gap: "48px",
                marginTop: "24px",
              }}
            >
              {/* ================= LEFT CONTENT ================= */}
              <div>{renderContent()}</div>

              {/* ================= RIGHT PREVIEW ================= */}
              {renderPreview()}
            </div>
          </Box>
        </Modal.Section>
      </Modal>
    </Page>
  );
}