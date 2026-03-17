import { json, redirect } from "@remix-run/node";
import { useLoaderData, Form, useNavigate } from "@remix-run/react";
import prisma from "../db.server";
import { authenticate } from "../shopify.server";
import {
  Page,
  Layout,
  Card,
  TextField,
  Select,
  Button,
  BlockStack,
  InlineStack,
  Text,
  Thumbnail,
  Modal,
  ButtonGroup,
  Box,
  RadioButton,
  
} from "@shopify/polaris";
import { useState } from "react";
import { DeleteIcon, ArrowUpIcon, DuplicateIcon ,ArrowDownIcon, TextAlignLeftIcon, PlayIcon } from "@shopify/polaris-icons";
/* ==============================
   LOADER
============================== */

export async function loader({ request }) {
  const { admin } = await authenticate.admin(request);

  const url = new URL(request.url);
  const type = url.searchParams.get("type");
  const value = url.searchParams.get("value");

  let products = [];

  if (type) {
    let queryString = "";

    switch (type) {
      case "tag":
        queryString = `tag:${value}`;
        break;
      case "vendor":
        queryString = `vendor:${value}`;
        break;
      case "type":
        queryString = `product_type:${value}`;
        break;
      case "handle":
        queryString = `handle:${value}`;
        break;
      case "url":
        queryString = value;
        break;
      case "all":
        queryString = "";
        break;
    }

    const response = await admin.graphql(`
      {
        products(first: 20, query: "${queryString}") {
          edges {
            node {
              id
              title
              featuredImage {
                url
              }
            }
          }
        }
      }
    `);

    const jsonData = await response.json();
    products = jsonData.data?.products?.edges.map(e => e.node) || [];
  }

  return json({ products });
}

/* ==============================
   ACTION
============================== */

export async function action({ request }) {
  const { session } = await authenticate.admin(request);
  const shop = session.shop;

  const formData = await request.formData();

  const name = formData.get("name");
  const optionSetsRaw = formData.get("optionSets");

  if (!optionSetsRaw) {
    throw new Error("No option sets received");
  }

  const optionSets = JSON.parse(optionSetsRaw);
console.log("FORM DATA:", Object.fromEntries(formData));
  await prisma.optionSet.create({
    data: {
      shop,
      name,

      sets: {
        create: optionSets.map((set, index) => ({
          labelProduct: set.labelProduct || null,
          labelCart: set.labelCart || null,
          inputType: set.inputType, // REQUIRED
          className: set.className || null,
          required: set.required === "yes",
          defaultValue: set.defaultValue || null,
          placeholder: set.placeholder || null,
          characterLimit: set.characterLimit
            ? parseInt(set.characterLimit)
            : null,
          helpText: set.helpText || null,
          helpTextType: set.helpTextType || null,
          min: set.min ? parseInt(set.min) : null,
          max: set.max ? parseInt(set.max) : null,
          sortOrder: index,

          values: {
            create:
              ["radio", "checkbox", "select", "swatches"].includes(
                set.inputType
              )
                ? set.values.map((v, i) => ({
                    value: v.value,
                    color: v.color || null,
                    sortOrder: i,
                  }))
                : [],
          },
          
        })),
      },
    },
  });

  return redirect("/app/options");
}

/* ==============================
   COMPONENT
============================== */

export default function NewOptionSet() {
  const { products } = useLoaderData();
  const navigate = useNavigate();
  const [optionName, setOptionName] = useState("");
const [conditions, setConditions] = useState([
  { type: "tag", value: "", operator: "AND" },
]);
const [operators, setOperators] = useState([]); // to store AND/OR operators between conditions

  const [conditionType, setConditionType] = useState("tag");
  const [conditionValue, setConditionValue] = useState("");

  const [inputType, setInputType] = useState("text");
  const [optionSets, setOptionSets] = useState([
    {
      labelProduct: "",
      labelCart: "",
      inputType: "text",
      values: [{ value: "", color: "#000000" }],
     className: "",
    required: "no",
    defaultValue: "",
    placeholder: "",
    characterLimit: "",
    helpTextType: "tooltip",
    helpText: "",
    showAdvanced: false,
    min: "",
    max: "",
    },
    ]);
  const [values, setValues] = useState([
    { value: "", color: "#000000" },
  ]);

  const [required, setRequired] = useState("no");

  const showOptionValues =
    ["radio", "checkbox", "select", "swatches"].includes(inputType);

//   const previewProducts = () => {
//     const params = new URLSearchParams();
//     params.append("type", conditionType);
//     params.append("value", conditionValue);
//     navigate("?" + params.toString());
//   };
const [productModalOpen, setProductModalOpen] = useState(false);

const addCondition = (index, operator) => {
  const copy = [...conditions];

  // Set operator for current row
  copy[index].operator = operator;

  // Add new row
  copy.push({
    type: "tag",
    value: "",
    operator: "AND",
  });

  setConditions(copy);
};



const removeCondition = (index) => {
  const copy = [...conditions];
  copy.splice(index, 1);
  setConditions(copy);
};


const updateCondition = (index, field, value) => {
  const copy = [...conditions];
  copy[index][field] = value;
  setConditions(copy);
};

  function previewProducts() {
    const currentParams = new URLSearchParams(window.location.search);

    conditions.forEach((c, index) => {
      currentParams.set(`type_${index}`, c.type);
      currentParams.set(`value_${index}`, c.value);
    });

    window.location.search = currentParams.toString();
  }
const [bulkModalOpen, setBulkModalOpen] = useState(false);
  const [bulkText, setBulkText] = useState("");
  const [activeSetIndex, setActiveSetIndex] = useState(null);

  /* ---------------- OPTION SET ACTIONS ---------------- */

  const moveSetUp = (index) => {
    if (index === 0) return;
    const copy = [...optionSets];
    [copy[index - 1], copy[index]] =
      [copy[index], copy[index - 1]];
    setOptionSets(copy);
  };

  const duplicateSet = (index) => {
    const copy = [...optionSets];
    copy.splice(index + 1, 0, { ...optionSets[index] });
    setOptionSets(copy);
  };

  const deleteSet = (index) => {
    if (optionSets.length === 1) return;
    setOptionSets(optionSets.filter((_, i) => i !== index));
  };

  const updateSetField = (index, field, value) => {
    const copy = [...optionSets];
    copy[index][field] = value;
    setOptionSets(copy);
  };

  /* ---------------- VALUE ACTIONS ---------------- */

  const addValue = (setIndex) => {
    const copy = [...optionSets];
    copy[setIndex].values.push({ value: "", color: "#000000" });
    setOptionSets(copy);
  };

  const removeValue = (setIndex, valueIndex) => {
    const copy = [...optionSets];
    copy[setIndex].values.splice(valueIndex, 1);
    setOptionSets(copy);
  };

  const moveValueUp = (setIndex, valueIndex) => {
    if (valueIndex === 0) return;
    const copy = [...optionSets];
    const values = copy[setIndex].values;
    [values[valueIndex - 1], values[valueIndex]] =
      [values[valueIndex], values[valueIndex - 1]];
    setOptionSets(copy);
  };

  const moveValueDown = (setIndex, valueIndex) => {
    const copy = [...optionSets];
    const values = copy[setIndex].values;
    if (valueIndex === values.length - 1) return;
    [values[valueIndex + 1], values[valueIndex]] =
      [values[valueIndex], values[valueIndex + 1]];
    setOptionSets(copy);
  };

  const updateValue = (setIndex, valueIndex, newValue) => {
    const copy = [...optionSets];
    copy[setIndex].values[valueIndex].value = newValue;
    setOptionSets(copy);
  };

  const updateColor = (setIndex, valueIndex, newColor) => {
    const copy = [...optionSets];
    copy[setIndex].values[valueIndex].color = newColor;
    setOptionSets(copy);
  };

  /* ---------------- BULK ADD ---------------- */

  const openBulkModal = (index) => {
    setActiveSetIndex(index);
    setBulkModalOpen(true);
  };

  const handleBulkSave = () => {
    const newValues = bulkText
      .split("\n")
      .map((v) => v.trim())
      .filter((v) => v !== "")
      .map((v) => ({ value: v, color: "#000000" }));

    const copy = [...optionSets];
    copy[activeSetIndex].values.push(...newValues);

    setOptionSets(copy);
    setBulkText("");
    setBulkModalOpen(false);
  };

  const toggleAdvanced = (index) => {
    const copy = [...optionSets];
    copy[index].showAdvanced = !copy[index].showAdvanced;
    setOptionSets(copy);
  };
  
  return (
    <Page title="Option Set Builder">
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
          <Card padding="500">
            <Form method="post">
              <BlockStack gap="500">

               <TextField
                label="Option Name"
                value={optionName}
                onChange={setOptionName}
              />
                 <input type="hidden" name="name" value={optionName} />

                    {/* Your optionSets UI here */}

                    {/* VERY IMPORTANT */}
                    <input
                      type="hidden"
                      name="optionSets"
                      value={JSON.stringify(optionSets)}
                    />

                {/* CONDITION BUILDER */}

            <Card padding="400" background="bg-surface-secondary">
                <BlockStack gap="400">

                    {conditions.map((condition, index) => (
                    <BlockStack key={index} gap="200">

                        {/* Show operator between rows */}
                     {index > 0 && (
                        <div
                            style={{
                            display: "flex",
                            alignItems: "center",
                            margin: "16px 0",
                            }}
                        >
                            <div
                            style={{
                                flex: 1,
                                borderTop: "2px solid #2d2d2d",
                            }}
                            />

                            <div
                            style={{
                                padding: "0 16px",
                                fontSize: "14px",
                                fontWeight: 600,
                                color: "#2d2d2d",
                            }}
                            >
                            {conditions[index - 1].operator}
                            </div>

                            <div
                            style={{
                                flex: 1,
                                borderTop: "2px solid #2d2d2d",
                            }}
                            />
                        </div>
                        )}

                        <InlineStack gap="300" align="center" wrap={false}>

                            <Text>When product</Text>

                            <Select
                                value={condition.type}
                                onChange={(v) =>
                                updateCondition(index, "type", v)
                                }
                                options={[
                                { label: "Tag", value: "tag" },
                                { label: "Vendor", value: "vendor" },
                                { label: "Type", value: "type" },
                                { label: "Handle", value: "handle" },
                                { label: "URL", value: "url" },
                                { label: "All Products", value: "all" }
                                ]}
                            />

                            {condition.type !== "all" && (
                                <>
                                <Text>is</Text>

                                {/* 🔥 THIS BOX MAKES INPUT EXPAND */}
                                <div style={{ flex: 1, minWidth: 400 }}>
                                    <TextField
                                    value={condition.value}
                                    onChange={(v) =>
                                        updateCondition(index, "value", v)
                                    }
                                    autoComplete="off"
                                    />
                                </div>
                                </>
                            )}

                            {index === conditions.length - 1 && (
                                <>
                                <Button onClick={() => addCondition(index, "AND")}>
                                    AND
                                </Button>
                                <Button onClick={() => addCondition(index, "OR")}>
                                    OR
                                </Button>
                                </>
                            )}
                        {conditions.length > 1 && (
                                    <Button
                                    icon={DeleteIcon}
                                    tone="critical"
                                    onClick={() => removeCondition(index)}
                                    />
                                )}
                            </InlineStack>

                    </BlockStack>
                    ))}

                    <InlineStack gap="300">
                    <Button variant="primary" onClick={previewProducts}>
                        Preview matching products
                    </Button>
                    </InlineStack>

                </BlockStack>
             </Card>



                {/* MATCHING PRODUCTS POPUP */}

                <Modal
                  open={products.length > 0}
                  onClose={() => setProductModalOpen(false)}
                  title="Matching Products"
                  primaryAction={{
                    content: "Done",
                    onAction: () => setProductModalOpen(false),
                  }}
                >
                  <Modal.Section>
                    <BlockStack gap="300">

                      {products.map(product => (
                        <InlineStack
                          key={product.id}
                          gap="300"
                          align="center"
                        >
                          <input
                            type="checkbox"
                            name="selectedProducts"
                            value={product.id}
                          />

                          <Thumbnail
                            source={product.featuredImage?.url}
                            alt={product.title}
                          />

                          <Text>{product.title}</Text>
                        </InlineStack>
                      ))}

                    </BlockStack>
                  </Modal.Section>
                </Modal>

        <BlockStack gap="500">
        {optionSets.map((set, index) => {
            const showOptionValues =
            ["radio", "checkbox", "select", "swatches"].includes(set.inputType);

            return (
            <Card key={index}>
                <Box padding="500">
                {/* HEADER */}
            <InlineStack align="space-between" blockAlign="start">

                {/* LEFT SIDE - takes full remaining space */}
                <div style={{ flex: 1, marginRight: 16 }}>
                    <TextField
                    label="Label on Product"
                    value={set.labelProduct}
                    onChange={(v) =>
                        updateSetField(index, "labelProduct", v)
                    }
                    />
                </div>

                {/* RIGHT ACTION BUTTONS */}
                <ButtonGroup segmented>
                    <Button
                        icon={ArrowDownIcon}
                        onClick={() => moveSetUp(index)}
                    />
                    <Button
                        icon={DuplicateIcon}
                        onClick={() => duplicateSet(index)}
                    />
                    <Button
                        icon={DeleteIcon}
                        tone="critical"
                        onClick={() => deleteSet(index)}
                    />
                </ButtonGroup>

            </InlineStack>


                <Box paddingBlockStart="500">
                    <BlockStack gap="400">
                    {/* LABEL CART + INPUT TYPE */}
                    <InlineStack gap="400">
                        <div style={{ flex: 1, maxWidth: "500px" }}>
                        <TextField
                            label="Label on Cart"
                            value={set.labelCart}
                            onChange={(v) =>
                            updateSetField(index, "labelCart", v)
                            }
                        />
                        </div>

                        <div style={{ width: "220px" }}>
                        <Select
                            label="Input Type"
                            value={set.inputType}
                            onChange={(v) =>
                            updateSetField(index, "inputType", v)
                            }
                            options={[
                            { label: "Text", value: "text" },
                            { label: "Large Text", value: "textarea" },
                            { label: "Number", value: "number" },
                            { label: "Radio Button", value: "radio" },
                            { label: "Checkbox", value: "checkbox" },
                            { label: "Dropdown", value: "select" },
                            { label: "Swatches", value: "swatches" },
                            ]}
                        />
                        </div>
                    </InlineStack>
                {set.inputType === "number" && (
                  <Card padding="500">
                    <BlockStack gap="500">

                  {/* ROW 1 */}
                  <InlineStack gap="500">

                    <div style={{ flex: 1 }}>
                      <TextField
                        label="Class Name"
                        value={set.className}
                        onChange={(v) =>
                          updateSetField(index, "className", v)
                        }
                      />
                    </div>

                    <div style={{ flex: 1 }}>
                      <BlockStack gap="200">
                        <Text>Required Field</Text>
                        <InlineStack gap="400">
                          <RadioButton
                            label="No"
                            checked={set.required === "no"}
                            onChange={() =>
                              updateSetField(index, "required", "no")
                            }
                          />
                          <RadioButton
                            label="Yes"
                            checked={set.required === "yes"}
                            onChange={() =>
                              updateSetField(index, "required", "yes")
                            }
                          />
                        </InlineStack>
                      </BlockStack>
                    </div>

                  </InlineStack>

                    {/* ROW 2 */}
                    <InlineStack gap="500">

                      <div style={{ flex: 1 }}>
                        <TextField
                          label="Default Value"
                          type="number"
                          value={set.defaultValue}
                          onChange={(v) =>
                            updateSetField(index, "defaultValue", v)
                          }
                        />
                      </div>

                      <div style={{ flex: 1 }}>
                        <TextField
                          label="Placeholder Text"
                          value={set.placeholder}
                          onChange={(v) =>
                            updateSetField(index, "placeholder", v)
                          }
                        />
                      </div>

                    </InlineStack>

                    {/* ROW 3 — NUMBER ONLY */}
                    <InlineStack gap="500">

                      <div style={{ flex: 1 }}>
                        <TextField
                          label="Min"
                          type="number"
                          value={set.min || ""}
                          onChange={(v) =>
                            updateSetField(index, "min", v)
                          }
                        />
                      </div>

                      <div style={{ flex: 1 }}>
                        <TextField
                          label="Max"
                          type="number"
                          value={set.max || ""}
                          onChange={(v) =>
                            updateSetField(index, "max", v)
                          }
                        />
                      </div>

                    </InlineStack>

                    {/* HELP TEXT */}
                    <InlineStack gap="300" align="end">

                      <div style={{ width: 150 }}>
                        <Select
                          label="Help Text"
                          value={set.helpTextType}
                          onChange={(v) =>
                            updateSetField(index, "helpTextType", v)
                          }
                          options={[
                            { label: "Tooltip", value: "tooltip" },
                            { label: "Inline", value: "inline" },
                          ]}
                        />
                      </div>

                      <div style={{ flex: 1 }}>
                        <TextField
                          label=" "
                          value={set.helpText}
                          onChange={(v) =>
                            updateSetField(index, "helpText", v)
                          }
                        />
                      </div>

                    </InlineStack>

                    </BlockStack>
                  </Card>
                )}
                    {/* OPTION VALUES */}
                    {showOptionValues && (
                        <Card title="Option Values" sectioned>
                        <BlockStack gap="300">
                            {set.values.map((item, valueIndex) => (
                            <InlineStack
                                key={valueIndex}
                                gap="200"
                                align="center"
                            >
                                <div style={{ flex: 1 }}>
                                <TextField
                                    value={item.value}
                                    onChange={(v) =>
                                    updateValue(index, valueIndex, v)
                                    }
                                />
                                </div>

                                {set.inputType === "swatches" && (
                                <input
                                    type="color"
                                    value={item.color}
                                    onChange={(e) =>
                                    updateColor(
                                        index,
                                        valueIndex,
                                        e.target.value
                                    )
                                    }
                                    style={{ width: 40, height: 40 }}
                                />
                                )}

                                <Button
                                icon={ArrowUpIcon}
                                onClick={() =>
                                    moveValueUp(index, valueIndex)
                                }
                                />
                                <Button
                                icon={ArrowDownIcon}
                                onClick={() =>
                                    moveValueDown(index, valueIndex)
                                }
                                />
                                <Button
                                tone="critical"
                                icon={DeleteIcon}
                                onClick={() =>
                                    removeValue(index, valueIndex)
                                }
                                />
                            </InlineStack>
                            ))}

                            <InlineStack gap="300">
                            <Button onClick={() => addValue(index)}>
                                Add Another Option Value
                            </Button>

                            <Button onClick={() => openBulkModal(index)}>
                                Bulk Add
                            </Button>
                            </InlineStack>
                        </BlockStack>
                        </Card>
                    )}
                     
                <BlockStack key={`adv-${index}`} gap="500" style={{ justifyContent: "flex-start" }}>
                  <Button
                    variant="plain"
                    onClick={() => toggleAdvanced(index)}
                    align="start"
                    style={{ textDecoration: set.showAdvanced ? "underline" : "none", justifyContent: "flex-start" }}
                  >
                    {set.showAdvanced ? "Hide Advanced Options" : "Show Advanced Options"}
                  </Button>

                  {set.showAdvanced && (
                    <Card padding="500">
                      <BlockStack gap="500">

                        {/* ROW 1 */}
                        <InlineStack gap="500">

                          <div style={{ flex: 1 }}>
                            <TextField
                              label="Class Name"
                              value={set.className}
                              onChange={(v) =>
                                updateSetField(index, "className", v)
                              }
                            />
                          </div>

                          <div style={{ flex: 1 }}>
                            <BlockStack gap="200">
                              <Text variant="bodyMd">Required Field</Text>

                              <InlineStack gap="400">
                                <RadioButton
                                  label="No"
                                  checked={set.required === "no"}
                                  onChange={() =>
                                    updateSetField(index, "required", "no")
                                  }
                                />
                                <RadioButton
                                  label="Yes"
                                  checked={set.required === "yes"}
                                  onChange={() =>
                                    updateSetField(index, "required", "yes")
                                  }
                                />
                              </InlineStack>
                            </BlockStack>
                          </div>

                        </InlineStack>

                        {/* ROW 2 */}
                        <InlineStack gap="500">

                          <div style={{ flex: 1 }}>
                            <TextField
                              label="Default Value"
                              value={set.defaultValue}
                              onChange={(v) =>
                                updateSetField(index, "defaultValue", v)
                              }
                            />
                          </div>

                          <div style={{ flex: 1 }}>
                            <TextField
                              label="Placeholder Text"
                              value={set.placeholder}
                              onChange={(v) =>
                                updateSetField(index, "placeholder", v)
                              }
                            />
                          </div>

                        </InlineStack>

                        {/* ROW 3 */}
                        <InlineStack gap="500">

                          <div style={{ flex: 1 }}>
                            <TextField
                              label="Character Limit"
                              type="number"
                              value={set.characterLimit}
                              onChange={(v) =>
                                updateSetField(index, "characterLimit", v)
                              }
                            />
                          </div>

                          <div style={{ flex: 1 }}>
                            <InlineStack gap="300" align="end">

                              <div style={{ width: 150 }}>
                                <Select
                                  label="Help Text"
                                  value={set.helpTextType}
                                  onChange={(v) =>
                                    updateSetField(index, "helpTextType", v)
                                  }
                                  options={[
                                    { label: "Tooltip", value: "tooltip" },
                                    { label: "Inline", value: "inline" },
                                  ]}
                                />
                              </div>

                              <div style={{ flex: 1, marginTop: "19px" }}>
                                <TextField
                                  label=" "
                                  value={set.helpText}
                                  onChange={(v) =>
                                    updateSetField(index, "helpText", v)
                                  }
                                />
                              </div>

                            </InlineStack>
                          </div>

                        </InlineStack>

                      </BlockStack>
                    </Card>
                  )}
                </BlockStack>
                    </BlockStack>
                </Box>
              </Box>
          </Card>
          );
         })}

          <Box paddingBlockStart="500">
            <div style={{ maxWidth: 220 }}>
              <Button
                fullWidth
                variant="secondary"
                size="large"
                onClick={() =>
                  setOptionSets([
                    ...optionSets,
                    {
                      labelProduct: "",
                      labelCart: "",
                      inputType: "text",
                      values: [{ value: "", color: "#000000" }],
                      className: "",
                      required: "no",
                      defaultValue: "",
                      placeholder: "",
                      characterLimit: "",
                      helpTextType: "tooltip",
                      helpText: "",
                      showAdvanced: false,
                      min: "",
                      max: "",
                    },
                  ])
                }
              >
                Add Another Custom Field
              </Button>
            </div>
          </Box>
      {/* BULK MODAL */}
              <Modal
                open={bulkModalOpen}
                onClose={() => setBulkModalOpen(false)}
                title="Bulk Add Values"
                primaryAction={{
                  content: "Save Values",
                  onAction: handleBulkSave,
                }}
                secondaryActions={[
                  {
                    content: "Cancel",
                    onAction: () => setBulkModalOpen(false),
                  },
                ]}
              >
                <Modal.Section>
                  <TextField
                    label="Paste values (one per line)"
                    multiline={6}
                    value={bulkText}
                    onChange={setBulkText}
                  />
                </Modal.Section>
              </Modal>
              </BlockStack>
                <Button submit variant="primary">
                  Save
                </Button>

              </BlockStack>
            </Form>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}
