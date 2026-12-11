import { execSync } from "node:child_process";
import { cpSync, mkdirSync, rmSync } from "node:fs";
import path from "node:path";

const root = process.cwd();

const apps = [
  { name: "Login", dir: "login/swasth-link-hub-main", output: "" },
  { name: "Patient", dir: "patient/integration-user-main/Patient/heal-buddy-dash-65-main", output: "patient" },
  { name: "Doctor", dir: "doctor/doctor-main", output: "doctor" },
  { name: "Pharmacist", dir: "pharmacist/pharmacist-main", output: "pharmacist" },
  { name: "Official", dir: "offical/health-empower-portal-45-main", output: "official" },
];

rmSync(path.join(root, "dist"), { recursive: true, force: true });

for (const app of apps) {
  const appDir = path.join(root, app.dir);

  console.log(`\n========== Building ${app.name} ==========`);

  execSync("npm ci", {
    cwd: appDir,
    stdio: "inherit",
  });

  execSync("npm run build", {
    cwd: appDir,
    stdio: "inherit",
  });

  const destination = path.join(root, "dist", app.output);

  mkdirSync(destination, { recursive: true });
  cpSync(path.join(appDir, "dist"), destination, { recursive: true });

  console.log(`${app.name} copied successfully.`);
}

console.log("\nAll five apps built and combined successfully!");
