import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Project paths
const ROOT_DIR = fileURLToPath(new URL("../", import.meta.url));

const CATALOG_DIR = path.join(
  ROOT_DIR,
  "src",
  "data",
  "catalog"
);

const CATEGORIES_FILE = path.join(
  CATALOG_DIR,
  "categories.json"
);

const PRODUCTS_DIR = path.join(
  CATALOG_DIR,
  "products"
);

const ASSETS_DIR = path.join(
  ROOT_DIR,
  "public",
  "catalog",
  "products"
);

// Asset size limits
const MAX_IMAGE_SIZE = 300 * 1024;
const MAX_PDF_SIZE = 1024 * 1024;

// Expected asset names
const IMAGE_FILENAME = "image.webp";
const TECHNICAL_SHEET_FILENAME = "technical-sheet.pdf";

// Validation results
const errors = [];
const warnings = [];

// Validation patterns
const KEBAB_CASE_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const CATEGORY_CODE_PATTERN = /^[A-Z]{2}$/;

// Read JSON files
async function readJson(filePath) {
  const content = await readFile(filePath, "utf8");
  return JSON.parse(content);
}

// Load categories
async function loadCategories() {
  const categories = await readJson(CATEGORIES_FILE);

  if (!Array.isArray(categories)) {
    throw new Error("Categories must be an array.");
  }

  return categories;
}

// Load products
async function loadProducts() {
  const files = await readdir(PRODUCTS_DIR);
  const products = [];

  for (const file of files.sort()) {
    if (!file.endsWith(".json")) continue;

    const filePath = path.join(PRODUCTS_DIR, file);
    const data = await readJson(filePath);

    if (!Array.isArray(data)) {
      errors.push(`${file}: Products must be an array.`);
      continue;
    }

    for (const product of data) {
      products.push({
        ...product,
        sourceFile: file,
      });
    }
  }

  return products;
}

// Validate non-empty strings
function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

// Validate kebab-case identifiers
function isKebabCase(value) {
  return (
    typeof value === "string" &&
    KEBAB_CASE_PATTERN.test(value)
  );
}

// Validate arrays of strings
function isStringArray(value) {
  return (
    Array.isArray(value) &&
    value.every(isNonEmptyString)
  );
}

// Validate unique field values
function validateUniqueField(items, field, entityName) {
  const seen = new Map();

  for (const item of items) {
    const value = item[field];

    // Skip empty optional values
    if (value === null || value === undefined || value === "") {
      continue;
    }

    const normalizedValue = String(value).trim().toLowerCase();

    const location = item.sourceFile ?? "categories.json";

    if (seen.has(normalizedValue)) {
      const previous = seen.get(normalizedValue);

      errors.push(
        `Duplicate ${entityName} ${field}: "${value}" ` +
        `(${previous.name} in ${previous.location}, ` +
        `${item.name} in ${location}).`
      );
    } else {
      seen.set(normalizedValue, {
        name: item.name,
        location,
      });
    }
  }
}

// Validate catalog duplicates
function validateDuplicates(categories, products) {
  validateUniqueField(categories, "id", "category");
  validateUniqueField(categories, "code", "category");

  validateUniqueField(products, "id", "product");
  validateUniqueField(products, "slug", "product");
}

// Validate category structure
function validateCategories(categories) {
  for (const category of categories) {
    const context = `Category "${category.id ?? "unknown"}"`;

    if (!isKebabCase(category.id)) {
      errors.push(`${context}: Invalid id.`);
    }

    if (
      category.code !== null &&
      (
        typeof category.code !== "string" ||
        !CATEGORY_CODE_PATTERN.test(category.code)
      )
    ) {
      errors.push(`${context}: Invalid category code.`);
    }

    if (!isNonEmptyString(category.name)) {
      errors.push(`${context}: Invalid name.`);
    }

    if (
      !Number.isInteger(category.order) ||
      category.order < 1
    ) {
      errors.push(`${context}: Invalid order.`);
    }

    if (typeof category.active !== "boolean") {
      errors.push(`${context}: active must be a boolean.`);
    }
  }

  validateUniqueField(categories, "order", "category");
}

// Validate product structure
function validateProducts(products) {
  for (const product of products) {
    const context =
      `Product "${product.id ?? "unknown"}" ` +
      `in ${product.sourceFile}`;

    if (!isKebabCase(product.id)) {
      errors.push(`${context}: Invalid id.`);
    }

    if (!isKebabCase(product.slug)) {
      errors.push(`${context}: Invalid slug.`);
    }

    if (!isNonEmptyString(product.name)) {
      errors.push(`${context}: Invalid name.`);
    }

    if (!isKebabCase(product.categoryId)) {
      errors.push(`${context}: Invalid categoryId.`);
    }

    if (typeof product.description !== "string") {
      errors.push(`${context}: Invalid description.`);
    }

    if (!isStringArray(product.features)) {
      errors.push(`${context}: Invalid features.`);
    }

    if (!isStringArray(product.presentations)) {
      errors.push(`${context}: Invalid presentations.`);
    }

    if (typeof product.hasTechnicalSheet !== "boolean") {
      errors.push(
        `${context}: hasTechnicalSheet must be a boolean.`
      );
    }

    if (typeof product.featured !== "boolean") {
      errors.push(
        `${context}: featured must be a boolean.`
      );
    }

    if (typeof product.active !== "boolean") {
      errors.push(
        `${context}: active must be a boolean.`
      );
    }
  }
}

// Validate relationships between categories and products
function validateRelationships(categories, products) {
  const categoryMap = new Map(
    categories.map((category) => [
      category.id,
      category,
    ])
  );

  for (const product of products) {
    const context =
      `Product "${product.id}" in ${product.sourceFile}`;

    const category = categoryMap.get(product.categoryId);

    // Validate category existence
    if (!category) {
      errors.push(
        `${context}: Category "${product.categoryId}" does not exist.`
      );

      continue;
    }

    // Validate source file
    const expectedFile = `${product.categoryId}.json`;

    if (product.sourceFile !== expectedFile) {
      errors.push(
        `${context}: Expected source file "${expectedFile}".`
      );
    }

    // Validate category availability
    if (product.active && !category.active) {
      warnings.push(
        `${context}: Active product belongs to an inactive category.`
      );
    }

    // Validate featured product availability
    if (product.featured && !product.active) {
      warnings.push(
        `${context}: Featured product is inactive.`
      );
    }
  }
}

// Get file information
async function getFileInfo(filePath) {
  try {
    const info = await stat(filePath);

    return {
      exists: true,
      isFile: info.isFile(),
      size: info.size,
    };
  } catch (error) {
    if (error.code === "ENOENT") {
      return {
        exists: false,
        isFile: false,
        size: 0,
      };
    }

    throw error;
  }
}

// Format file sizes
function formatFileSize(bytes) {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  return `${(bytes / 1024).toFixed(2)} KB`;
}

// Validate individual asset files
function validateAssetFile(info, filename, maxSize, context) {
  if (!info.exists) return;

  if (!info.isFile) {
    errors.push(
      `${context}: "${filename}" is not a file.`
    );

    return;
  }

  if (info.size === 0) {
    errors.push(
      `${context}: "${filename}" is empty.`
    );

    return;
  }

  if (info.size > maxSize) {
    warnings.push(
      `${context}: "${filename}" exceeds the recommended size ` +
      `(${formatFileSize(info.size)} / ${formatFileSize(maxSize)}).`
    );
  }
}

// Validate product assets
async function validateProductAssets(products) {
  const summary = {
    images: 0,
    technicalSheets: 0,
    totalSize: 0,
  };

  for (const product of products) {
    if (!isKebabCase(product.id)) continue;

    const context = `Product "${product.id}"`;

    const productDir = path.join(
      ASSETS_DIR,
      product.id
    );

    const imagePath = path.join(
      productDir,
      IMAGE_FILENAME
    );

    const pdfPath = path.join(
      productDir,
      TECHNICAL_SHEET_FILENAME
    );

    // Read product directory
    let entries;

    try {
      entries = await readdir(productDir, {
        withFileTypes: true,
      });
    } catch (error) {
      if (error.code !== "ENOENT") {
        throw error;
      }

      if (product.active) {
        warnings.push(
          `${context}: Asset directory is missing.`
        );
      }

      if (product.hasTechnicalSheet) {
        errors.push(
          `${context}: Technical sheet is missing.`
        );
      }

      continue;
    }

    // Validate image
    const imageInfo = await getFileInfo(imagePath);

    if (imageInfo.exists) {
      validateAssetFile(
        imageInfo,
        IMAGE_FILENAME,
        MAX_IMAGE_SIZE,
        context
      );

      if (imageInfo.isFile && imageInfo.size > 0) {
        summary.images++;
        summary.totalSize += imageInfo.size;
      }
    } else if (product.active) {
      warnings.push(
        `${context}: Product image is missing.`
      );
    }

    // Validate technical sheet
    const pdfInfo = await getFileInfo(pdfPath);

    if (pdfInfo.exists) {
      validateAssetFile(
        pdfInfo,
        TECHNICAL_SHEET_FILENAME,
        MAX_PDF_SIZE,
        context
      );

      if (pdfInfo.isFile && pdfInfo.size > 0) {
        summary.technicalSheets++;
        summary.totalSize += pdfInfo.size;
      }

      if (!product.hasTechnicalSheet) {
        warnings.push(
          `${context}: PDF exists but hasTechnicalSheet is false.`
        );
      }
    } else if (product.hasTechnicalSheet) {
      errors.push(
        `${context}: Technical sheet is missing.`
      );
    }

    // Validate asset filenames
    const allowedFiles = new Set([
      IMAGE_FILENAME,
      TECHNICAL_SHEET_FILENAME,
      ".gitkeep",
    ]);

    for (const entry of entries) {
      if (!allowedFiles.has(entry.name)) {
        warnings.push(
          `${context}: Unexpected asset "${entry.name}".`
        );
      }
    }
  }

  return summary;
}

// Detect orphan asset directories
async function validateOrphanDirectories(products) {
  const productIds = new Set(
    products.map((product) => product.id)
  );

  let entries;

  try {
    entries = await readdir(ASSETS_DIR, {
      withFileTypes: true,
    });
  } catch (error) {
    if (error.code === "ENOENT") return;

    throw error;
  }

  for (const entry of entries) {
    if (
      entry.isDirectory() &&
      !productIds.has(entry.name)
    ) {
      warnings.push(
        `Orphan asset directory: "${entry.name}".`
      );
    }
  }
}

// Main validation process
async function main() {
  console.log("\nRay Color - Catalog Validator");
  console.log("=============================\n");

  const categories = await loadCategories();
  const products = await loadProducts();

  // Run catalog validations
validateDuplicates(categories, products);
validateCategories(categories);
validateProducts(products);
validateRelationships(categories, products);

// Run asset validations
const assetSummary = await validateProductAssets(products);
await validateOrphanDirectories(products);

  console.log(`Categories: ${categories.length}`);
  console.log(`Products: ${products.length}`);

  console.log("\nProducts by category:");

  for (const category of categories) {
    const count = products.filter(
      (product) => product.categoryId === category.id
    ).length;

    console.log(`  ${category.name}: ${count}`);
  }

  // Asset summary
  console.log("\nAsset summary:");
  console.log(`  Images: ${assetSummary.images}/${products.length}`);
  console.log(`  Technical sheets: ${assetSummary.technicalSheets}`);
  console.log(
    `  Total asset size: ${formatFileSize(assetSummary.totalSize)}`
  );

  console.log("\nValidation summary");
  console.log("------------------");
  console.log(`Errors: ${errors.length}`);
  console.log(`Warnings: ${warnings.length}`);

  if (warnings.length > 0) {
    console.warn("\nWarnings:");
    console.warn(warnings.join("\n"));
  }

  if (errors.length > 0) {
    console.error("\nErrors:");
    console.error(errors.join("\n"));

    process.exitCode = 1;
  } else {
    console.log("\nCatalog validation passed.");
  }
}

main().catch((error) => {
  console.error("\nCatalog validation failed:");
  console.error(error.message);
  process.exitCode = 1;
});