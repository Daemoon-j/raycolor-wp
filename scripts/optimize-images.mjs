
import sharp from "sharp";
import path from "node:path";
import fs from "node:fs/promises";

// Default optimization settings
const DEFAULT_INPUT = "public/images";
const DEFAULT_MAX_SIZE = 1920;
const DEFAULT_QUALITY = 82;

const SUPPORTED_EXTENSIONS = new Set([
  ".png",
  ".jpg",
  ".jpeg",
]);

const inputDirectory = path.resolve(
  process.argv[2] || DEFAULT_INPUT
);

const maxSize = Number(
  process.argv[3] || DEFAULT_MAX_SIZE
);

const quality = Number(
  process.argv[4] || DEFAULT_QUALITY
);

// Validate optimization settings
if (
  !Number.isInteger(maxSize) ||
  maxSize <= 0 ||
  !Number.isInteger(quality) ||
  quality < 1 ||
  quality > 100
) {
  console.error("Invalid optimization settings.");
  process.exit(1);
}

const stats = {
  optimized: 0,
  skipped: 0,
  failed: 0,
  originalBytes: 0,
  optimizedBytes: 0,
};

// Format file sizes for the console
function formatSize(bytes) {
  if (bytes >= 1_000_000) {
    return `${(bytes / 1_000_000).toFixed(2)} MB`;
  }

  return `${(bytes / 1_000).toFixed(2)} KB`;
}

// Find supported images recursively
async function findImages(directory) {
  const entries = await fs.readdir(directory, {
    withFileTypes: true,
  });

  const images = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      images.push(...await findImages(fullPath));
    } else if (
      entry.isFile() &&
      SUPPORTED_EXTENSIONS.has(
        path.extname(entry.name).toLowerCase()
      )
    ) {
      images.push(fullPath);
    }
  }

  return images;
}

// Optimize a single image
async function optimizeImage(inputPath) {
  const parsedPath = path.parse(inputPath);

  const outputPath = path.join(
    parsedPath.dir,
    `${parsedPath.name}.webp`
  );

  try {
    const originalFile = await fs.stat(inputPath);

    const buffer = await sharp(inputPath)
      .rotate()
      .resize({
        width: maxSize,
        height: maxSize,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality })
      .toBuffer();

    // Skip images when conversion increases file size
    if (buffer.length >= originalFile.size) {
      console.log(
        `[SKIPPED] ${path.relative(process.cwd(), inputPath)}`
      );

      stats.skipped++;
      return;
    }

    // Prevent overwriting existing images
    await fs.writeFile(outputPath, buffer, {
      flag: "wx",
    });

    const reduction =
      (1 - buffer.length / originalFile.size) * 100;

    console.log(
      `[OPTIMIZED] ${path.relative(process.cwd(), outputPath)}`
    );

    console.log(
      `  ${formatSize(originalFile.size)} -> ` +
      `${formatSize(buffer.length)} ` +
      `(${reduction.toFixed(2)}% reduction)`
    );

    stats.optimized++;
    stats.originalBytes += originalFile.size;
    stats.optimizedBytes += buffer.length;
  } catch (error) {
    if (error.code === "EEXIST") {
      console.log(
        `[SKIPPED] ${path.relative(process.cwd(), outputPath)} already exists`
      );

      stats.skipped++;
      return;
    }

    console.error(
      `[ERROR] ${inputPath}: ${error.message}`
    );

    stats.failed++;
  }
}

// Run image optimization
async function main() {
  console.log("\nRayColor Image Optimizer");
  console.log("------------------------");
  console.log(`Directory: ${inputDirectory}`);
  console.log(`Maximum size: ${maxSize}px`);
  console.log(`WebP quality: ${quality}`);
  console.log("");

  const images = await findImages(inputDirectory);

  console.log(`Found ${images.length} images.\n`);

  for (const image of images) {
    await optimizeImage(image);
  }

  console.log("\nOptimization summary");
  console.log("------------------------");
  console.log(`Optimized: ${stats.optimized}`);
  console.log(`Skipped: ${stats.skipped}`);
  console.log(`Failed: ${stats.failed}`);
  console.log(
    `Original size: ${formatSize(stats.originalBytes)}`
  );
  console.log(
    `Optimized size: ${formatSize(stats.optimizedBytes)}`
  );
  console.log(
    `Potential savings: ${formatSize(
      stats.originalBytes - stats.optimizedBytes
    )}`
  );

  if (stats.failed > 0) {
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
