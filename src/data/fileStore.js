import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import express from "express";

const dataUrl = new URL("../../data/tickets.json", import.meta.url);
const dataPath = fileURLToPath(dataUrl);
export const app = express();

export async function readTickets() {
  try {
    const data = await readFile(dataPath, "utf8");
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

export async function writeTickets(tickets) {
  const json = JSON.stringify(tickets, null, 2) + "\n";
  await writeFile(dataPath, json, "utf8");
}
