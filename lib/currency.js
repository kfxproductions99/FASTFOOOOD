export const WHATSAPP_NUMBER = "923355707010";
export const WHATSAPP_DISPLAY = "03355707010";
export const DELIVERY_FEE = 150;
export const FREE_DELIVERY_THRESHOLD = 2500;

export function formatPKR(amount) {
  const num = Math.round(Number(amount) || 0);
  return `Rs. ${num.toLocaleString("en-PK")}`;
}

export function getDeliveryFee(subtotal) {
  if (!subtotal || subtotal <= 0) return 0;
  return subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
}

export function buildWhatsAppOrderMessage({
  customer,
  items,
  subtotal,
  deliveryFee,
  total,
}) {
  const itemLines = items
    .map((item, idx) => {
      const qty = item.quantity || 1;
      const itemTotal = item.price * qty;
      return `${idx + 1}. ${item.name}\n    Quantity: ${qty}\n    Price: ${formatPKR(item.price)}\n    Total: ${formatPKR(itemTotal)}`;
    })
    .join("\n");

  const whatsappDisplay = customer.whatsapp?.trim()
    ? customer.whatsapp.trim()
    : customer.phone.trim();

  const instructionsBlock = customer.instructions?.trim()
    ? customer.instructions.trim()
    : "None";

  return [
    "NEW CUSTOMER ORDER",
    "",
    "Customer Information:",
    `Name: ${customer.name.trim()}`,
    `Phone: ${customer.phone.trim()}`,
    `WhatsApp: ${whatsappDisplay}`,
    `Delivery Address: ${customer.address.trim()}`,
    `City/Area: ${customer.area.trim()}`,
    "",
    "ORDER DETAILS:",
    "",
    itemLines,
    "",
    "PAYMENT METHOD:",
    "Cash on Delivery",
    "",
    "ORDER SUMMARY:",
    `Subtotal: ${formatPKR(subtotal)}`,
    `Delivery Charges: ${deliveryFee === 0 ? "Free" : formatPKR(deliveryFee)}`,
    `Grand Total: ${formatPKR(total)}`,
    "",
    "Additional Instructions:",
    instructionsBlock,
    "",
    "Please confirm this order.",
  ].join("\n");
}

export function getWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}
