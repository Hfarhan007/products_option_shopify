// import React, { useState, useCallback } from 'react';
// import { 
//   Form, FormLayout, TextField, Select, Checkbox, 
//   Button, Card, InlineStack, BlockStack, Banner, Icon
// } from '@shopify/polaris';
// import { DragHandleIcon, DeleteIcon, PlusIcon } from '@shopify/polaris-icons';
// import {
//   DragDropContext,
//   Droppable,
//   Draggable,
// } from "@hello-pangea/dnd";
// import ProductSelector from "../components/ProductSelector";
// const OPTION_TYPES = [
//   { label: 'Text Input', value: 'text' },
//   { label: 'Textarea', value: 'textarea' },
//   { label: 'Dropdown Select', value: 'select' },
//   { label: 'Radio Buttons', value: 'radio' },
//   { label: 'Checkboxes', value: 'checkbox' },
//   { label: 'Color Swatches', value: 'color' },
//   { label: 'Image Swatches', value: 'image' },
//   { label: 'Date Picker', value: 'date' },
//   { label: 'File Upload', value: 'file' },
//   { label: 'Number', value: 'number' },
// ];

// export default function OptionSetBuilder({ initialData, onSave, onCancel }) {
//   const [title, setTitle] = useState(initialData?.title || '');
//   const [appliesTo, setAppliesTo] = useState(initialData?.appliesTo || 'specific');
//   const [productIds, setProductIds] = useState(initialData?.productIds || []);
//   const [options, setOptions] = useState(initialData?.options || []);
//   const [saving, setSaving] = useState(false);

//   const addOption = () => {
//     setOptions([...options, {
//       id: `temp-${Date.now()}`,
//       type: 'text',
//       label: '',
//       required: false,
//       values: []
//     }]);
//   };

//   const updateOption = (index, updates) => {
//     const newOptions = [...options];
//     newOptions[index] = { ...newOptions[index], ...updates };
//     setOptions(newOptions);
//   };

//   const removeOption = (index) => {
//     setOptions(options.filter((_, i) => i !== index));
//   };

//   const addValue = (optionIndex) => {
//     const newOptions = [...options];
//     newOptions[optionIndex].values.push({
//       id: `temp-${Date.now()}`,
//       label: '',
//       value: '',
//       priceAdjust: 0
//     });
//     setOptions(newOptions);
//   };

//   const handleDragEnd = (result) => {
//     if (!result.destination) return;
//     const items = Array.from(options);
//     const [reordered] = items.splice(result.source.index, 1);
//     items.splice(result.destination.index, 0, reordered);
//     setOptions(items);
//   };

//   const handleSave = async () => {
//     setSaving(true);
//     const payload = {
//       title,
//       appliesTo,
//       productIds,
//       options: options.map(opt => ({
//         type: opt.type,
//         label: opt.label,
//         placeholder: opt.placeholder,
//         required: opt.required,
//         settings: opt.settings,
//         values: opt.values.map(v => ({
//           label: v.label,
//           value: v.value,
//           priceAdjust: parseFloat(v.priceAdjust) || 0,
//           imageUrl: v.imageUrl,
//           color: v.color
//         }))
//       }))
//     };

//     const url = initialData ? `/api/options/${initialData.id}` : '/api/options';
//     const method = initialData ? 'PUT' : 'POST';

//     await fetch(url, {
//       method,
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(payload)
//     });

//     setSaving(false);
//     onSave();
//   };

//   return (
//     <Form onSubmit={handleSave}>
//       <FormLayout>
//         <TextField
//           label="Option Set Title"
//           value={title}
//           onChange={setTitle}
//           required
//         />
        
//         <Select
//           label="Applies To"
//           options={[
//             { label: 'Specific Products', value: 'specific' },
//             { label: 'All Products', value: 'all' },
//             { label: 'Specific Collection', value: 'collection' }
//           ]}
//           value={appliesTo}
//           onChange={setAppliesTo}
//         />

//         {appliesTo === 'specific' && (
//           <ProductSelector 
//             selected={productIds} 
//             onChange={setProductIds} 
//           />
//         )}

//         <Card title="Options" sectioned>
//           <DragDropContext onDragEnd={handleDragEnd}>
//             <Droppable droppableId="options">
//               {(provided) => (
//                 <div {...provided.droppableProps} ref={provided.innerRef}>
//                   {options.map((option, idx) => (
//                     <Draggable key={option.id} draggableId={option.id} index={idx}>
//                       {(provided) => (
//                         <div 
//                           ref={provided.innerRef}
//                           {...provided.draggableProps}
//                           className="option-item"
//                         >
//                           <Card sectioned>
//                             <InlineStack alignment="center">
//                               <div {...provided.dragHandleProps}>
//                                 <BlockStack icon={DragHandleIcon} />
//                               </div>
                              
//                               <Select
//                                 label="Type"
//                                 options={OPTION_TYPES}
//                                 value={option.type}
//                                 onChange={(val) => updateOption(idx, { type: val })}
//                               />
                              
//                               <TextField
//                                 label="Label"
//                                 value={option.label}
//                                 onChange={(val) => updateOption(idx, { label: val })}
//                               />
                              
//                               <Checkbox
//                                 label="Required"
//                                 checked={option.required}
//                                 onChange={(val) => updateOption(idx, { required: val })}
//                               />
                              
//                               <BlockStack 
//                                 icon={DeleteIcon} 
//                                 onClick={() => removeOption(idx)}
//                                 destructive
//                               />
//                             </InlineStack>

//                             {/* Values for select/radio/checkbox/color/image */}
//                             {['select', 'radio', 'checkbox', 'color', 'image'].includes(option.type) && (
//                               <div className="values-section">
//                                 {option.values.map((value, vIdx) => (
//                                   <InlineStack key={value.id} alignment="center">
//                                     <TextField
//                                       placeholder="Label"
//                                       value={value.label}
//                                       onChange={(val) => {
//                                         const newValues = [...option.values];
//                                         newValues[vIdx].label = val;
//                                         updateOption(idx, { values: newValues });
//                                       }}
//                                     />
//                                     <TextField
//                                       placeholder="Value"
//                                       value={value.value}
//                                       onChange={(val) => {
//                                         const newValues = [...option.values];
//                                         newValues[vIdx].value = val;
//                                         updateOption(idx, { values: newValues });
//                                       }}
//                                     />
//                                     <TextField
//                                       type="number"
//                                       prefix="$"
//                                       label="Price Adjust"
//                                       value={value.priceAdjust}
//                                       onChange={(val) => {
//                                         const newValues = [...option.values];
//                                         newValues[vIdx].priceAdjust = val;
//                                         updateOption(idx, { values: newValues });
//                                       }}
//                                     />
//                                     {option.type === 'color' && (
//                                       <input
//                                         type="color"
//                                         value={value.color || '#000000'}
//                                         onChange={(e) => {
//                                           const newValues = [...option.values];
//                                           newValues[vIdx].color = e.target.value;
//                                           updateOption(idx, { values: newValues });
//                                         }}
//                                       />
//                                     )}
//                                   </InlineStack>
//                                 ))}
//                                 <Button 
//                                   icon={DeleteIcon} 
//                                   onClick={() => addValue(idx)}
//                                 >
//                                   Add Value
//                                 </Button>
//                               </div>
//                             )}
//                           </Card>
//                         </div>
//                       )}
//                     </Draggable>
//                   ))}
//                   {provided.placeholder}
//                 </div>
//               )}
//             </Droppable>
//           </DragDropContext>
          
//           <Button icon={DeleteIcon} onClick={addOption}>
//             Add Option
//           </Button>
//         </Card>

//         <InlineStack distribution="trailing">
//           <Button onClick={onCancel}>Cancel</Button>
//           <Button primary loading={saving} onClick={handleSave}>
//             Save Option Set
//           </Button>
//         </InlineStack>
//       </FormLayout>
//     </Form>
//   );
// }