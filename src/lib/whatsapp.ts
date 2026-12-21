
export function buildTechnicalSheetMessage(
  productName: string,
  technicalSheetUrl: string
): string {
  return [
    `Hola, te comparto la ficha técnica de ${productName} de Ray Color.`,
    "",
    technicalSheetUrl,
  ].join("\n");
}

export function buildWhatsAppUrl(
  message: string,
  phoneNumber?: string
): string {
  const phone = phoneNumber?.replace(/\D/g, "") ?? "";

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function isValidPhoneNumber(
  countryCode: string,
  phoneNumber: string
): boolean {
  const phone = phoneNumber.replace(/\D/g, "");

  if (countryCode === "52" || countryCode === "1") {
    return /^\d{10}$/.test(phone);
  }

  return /^\d{8,15}$/.test(countryCode + phone);
}
