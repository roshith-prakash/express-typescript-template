import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const utilsDir = path.join(rootDir, "utils");

function runNpmInstall(args) {
  const npmExecPath = process.env.npm_execpath;
  if (npmExecPath) {
    execFileSync(process.execPath, [npmExecPath, "install", ...args], {
      cwd: rootDir,
      stdio: "inherit",
    });
    return;
  }

  const npmCmd = process.platform === "win32" ? "npm.cmd" : "npm";
  execFileSync(npmCmd, ["install", ...args], {
    cwd: rootDir,
    stdio: "inherit",
    shell: process.platform === "win32",
  });
}

function writeFileIfMissing(filePath, content) {
  const rel = path.relative(rootDir, filePath);
  if (fs.existsSync(filePath)) {
    console.log(`Skipped ${rel} (already exists)`);
    return;
  }
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, "utf8");
  console.log(`Created ${rel}`);
}

function updateUtilsIndex() {
  const indexPath = path.join(utilsDir, "index.ts");
  const content = fs.existsSync(indexPath)
    ? fs.readFileSync(indexPath, "utf8")
    : "";

  const imports = [
    'import cloudinary from "./cloudinary.ts";',
    'import upload from "./multer.ts";',
  ].filter((line) => !content.includes(line));

  const hasCloudinaryExport = /\bcloudinary\b/.test(
    content.match(/export\s*\{[^}]*\}/)?.[0] ?? ""
  );
  const hasUploadExport = /\bupload\b/.test(
    content.match(/export\s*\{[^}]*\}/)?.[0] ?? ""
  );

  let updated = content.trimEnd();

  if (imports.length > 0) {
    updated = `${imports.join("\n")}\n\n${updated}`;
  }

  if (!hasCloudinaryExport || !hasUploadExport) {
    const exportMatch = updated.match(/export\s*\{([^}]*)\}\s*;?/);
    if (exportMatch) {
      const existing = exportMatch[1]
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      if (!existing.includes("cloudinary")) existing.push("cloudinary");
      if (!existing.includes("upload")) existing.push("upload");
      updated = updated.replace(
        exportMatch[0],
        `export { ${existing.join(", ")} };`
      );
    } else {
      updated = `${updated}\n\nexport { cloudinary, upload };`;
    }
  }

  const finalContent = `${updated.trimEnd()}\n`;
  if (finalContent !== content) {
    fs.writeFileSync(indexPath, finalContent, "utf8");
    console.log("Updated utils/index.ts");
  } else {
    console.log("Skipped utils/index.ts (already configured)");
  }
}

function ensureEnvKeys(filePath) {
  const rel = path.relative(rootDir, filePath);
  const keys = [
    "CLOUDINARY_CLOUD=",
    "CLOUDINARY_APIKEY=",
    "CLOUDINARY_APISECRET=",
  ];

  const existing = fs.existsSync(filePath)
    ? fs.readFileSync(filePath, "utf8")
    : "";

  const missing = keys.filter((entry) => {
    const key = entry.slice(0, -1);
    return !new RegExp(`^${key}=`, "m").test(existing);
  });

  if (missing.length === 0) {
    console.log(`Skipped ${rel} (Cloudinary keys already present)`);
    return;
  }

  const prefix = existing.length > 0 && !existing.endsWith("\n") ? "\n" : "";
  const separator = existing.length > 0 ? "\n" : "";
  const block = `${prefix}${separator}# CLOUDINARY KEYS\n${missing.join("\n")}\n`;
  fs.writeFileSync(filePath, existing + block, "utf8");
  console.log(`Updated ${rel} with missing Cloudinary keys`);
}

const cloudinarySource = `import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config({ quiet: true });

// Configuring Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD,
  api_key: process.env.CLOUDINARY_APIKEY,
  api_secret: process.env.CLOUDINARY_APISECRET,
});

export default cloudinary;
`;

const multerSource = `import crypto from "node:crypto";
import path from "node:path";
import multer from "multer";

// Configuring storage for multer (uses OS temp dir with randomized filenames)
const storage = multer.diskStorage({
  filename: function (_, file, cb) {
    const ext = path.extname(file.originalname);
    cb(null, \`\${crypto.randomUUID()}\${ext}\`);
  },
});

// Initializing multer with a default 5 MB file size limit
const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

export default upload;
`;

console.log("Installing multer, cloudinary, and @types/multer...");
runNpmInstall(["cloudinary", "multer"]);
runNpmInstall(["-D", "@types/multer"]);

console.log("\nConfiguring files...");
writeFileIfMissing(path.join(utilsDir, "cloudinary.ts"), cloudinarySource);
writeFileIfMissing(path.join(utilsDir, "multer.ts"), multerSource);
updateUtilsIndex();
ensureEnvKeys(path.join(rootDir, ".env"));

if (fs.existsSync(path.join(rootDir, ".env.example"))) {
  ensureEnvKeys(path.join(rootDir, ".env.example"));
}

console.log(`
Done! Next steps:
  1. Fill in CLOUDINARY_CLOUD, CLOUDINARY_APIKEY, and CLOUDINARY_APISECRET in .env
  2. Import { cloudinary, upload } from "./utils/index.ts" where needed
  3. Run "npm run build" to verify compilation
`);
