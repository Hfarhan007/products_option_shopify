// import { json, redirect } from "@remix-run/node";
// import { useLoaderData, useNavigate, Form } from "@remix-run/react";
// import { useEffect, useState } from "react";
// import prisma from "../db.server";
// import { authenticate } from "../shopify.server";

// import {
//   Page,
//   Layout,
//   Card,
//   IndexTable,
//   Text,
//   Button,
//   InlineStack,
//   Badge,
// } from "@shopify/polaris";

// /* ==============================
//    LOADER
// ============================== */

// export async function loader({ request }) {
//   const { session } = await authenticate.admin(request);

//   const optionsets = await prisma.optionSet.findMany({
//     where: { shop: session.shop },
//     include: { sets: true },
//     orderBy: { createdAt: "desc" },
//   });

//   return json({ optionsets });
// }

// /* ==============================
//    ACTION (DELETE - Mongo Safe)
// ============================== */

// export async function action({ request }) {
//   const { session } = await authenticate.admin(request);
//   const formData = await request.formData();
//   const actionType = formData.get("_action");

//   if (actionType === "delete") {
//     const optionId = formData.get("optionId");

//     if (!optionId) {
//       throw new Error("Missing option ID");
//     }

//     // 1️⃣ Get all related fields
//     const fields = await prisma.optionField.findMany({
//       where: { optionSetId: optionId },
//       select: { id: true },
//     });

//     const fieldIds = fields.map((f) => f.id);

//     // 2️⃣ Delete all related values
//     if (fieldIds.length > 0) {
//       await prisma.optionValue.deleteMany({
//         where: {
//           optionFieldId: { in: fieldIds },
//         },
//       });
//     }

//     // 3️⃣ Delete fields
//     await prisma.optionField.deleteMany({
//       where: { optionSetId: optionId },
//     });

//     // 4️⃣ Delete option set
//     await prisma.optionSet.delete({
//       where: { id: optionId },
//     });

//     return redirect("/app/options");
//   }

//   return null;
// }

// /* ==============================
//    COMPONENT
// ============================== */

// export default function OptionsIndex() {
//   const { optionsets } = useLoaderData();
//   const navigate = useNavigate();

//   // Fix Polaris SSR warning
//   const [mounted, setMounted] = useState(false);

//   useEffect(() => {
//     setMounted(true);
//   }, []);

//   return (
//     <Page
//       title="Options"
//       primaryAction={{
//         content: "Create option",
//         url: "/app/options/new",
//       }}
//     >
//       <Layout>
//         <Layout.Section>
//           <Card padding="0">

//             {mounted && (
//               <IndexTable
//                 resourceName={{ singular: "option", plural: "options" }}
//                 itemCount={optionsets.length}
//                 selectable={false}
//                 headings={[
//                   { title: "Option Name" },
//                   { title: "Fields" },
//                   { title: "Created" },
//                   { title: "Actions" },
//                 ]}
//               >
//                 {optionsets.map((option, index) => (
//                   <IndexTable.Row
//                     id={option.id}
//                     key={option.id}
//                     position={index}
//                   >
//                     {/* NAME */}
//                     <IndexTable.Cell>
//                       <Text fontWeight="bold">
//                         {option.name}
//                       </Text>
//                     </IndexTable.Cell>

//                     {/* FIELD COUNT */}
//                     <IndexTable.Cell>
//                       <Badge>
//                         {option.sets.length} field(s)
//                       </Badge>
//                     </IndexTable.Cell>

//                     {/* CREATED DATE */}
//                     <IndexTable.Cell>
//                       {new Date(option.createdAt).toLocaleDateString()}
//                     </IndexTable.Cell>

//                     {/* ACTIONS */}
//                     <IndexTable.Cell>
//                       <InlineStack gap="200">

//                         <Button
//                           size="slim"
//                           onClick={() =>
//                             navigate(`/app/options/${option.id}`)
//                           }
//                         >
//                           Edit
//                         </Button>

//                         <Form method="post">
//                           <input
//                             type="hidden"
//                             name="_action"
//                             value="delete"
//                           />
//                           <input
//                             type="hidden"
//                             name="optionId"
//                             value={option.id}
//                           />

//                           <button
//                             type="submit"
//                             style={{
//                               background: "none",
//                               border: "1px solid #d82c0d",
//                               color: "#d82c0d",
//                               padding: "6px 12px",
//                               borderRadius: "6px",
//                               cursor: "pointer",
//                             }}
//                           >
//                             Delete
//                           </button>
//                         </Form>

//                       </InlineStack>
//                     </IndexTable.Cell>
//                   </IndexTable.Row>
//                 ))}
//               </IndexTable>
//             )}

//           </Card>
//         </Layout.Section>
//       </Layout>
//     </Page>
//   );
// }
