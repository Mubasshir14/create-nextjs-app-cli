#!/usr/bin/env node
import fs from "fs-extra";
import path from "path";
import inquirer from "inquirer";
import { execa } from "execa";
import chalk from "chalk";
import { fileURLToPath } from "url";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CURR_DIR = process.cwd();
const TEMPLATE_DIR = path.resolve(__dirname, "../template"); 

async function run() {
  console.log(chalk.cyan.bold("🚀 Create My Next App"));

  const answers = await inquirer.prompt([
    { name: "projectName", message: "Project name?", default: "my-app" },
  ]);

  const projectPath = path.join(CURR_DIR, answers.projectName);

  if (fs.existsSync(projectPath)) {
    console.log(chalk.red("❌ Folder already exists!"));
    process.exit(1);
  }

  fs.copySync(TEMPLATE_DIR, projectPath);
  console.log(chalk.green("✅ Template copied!"));

  console.log(chalk.yellow("📦 Installing dependencies..."));
  try {
    await execa("npm", ["install"], { cwd: projectPath, stdio: "inherit" });
  } catch (err) {
    console.log(chalk.red("❌ Dependency installation failed!"));
    process.exit(1);
  }

  console.log(chalk.green(`\n🎉 Done! cd ${answers.projectName} && npm run dev`));
}

run();
