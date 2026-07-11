import { fireworks } from "@ai-sdk/fireworks";

/**
 * Shared Gemma model reference — every agent step calls through this one
 * spot, so swapping model/provider later only touches this file.
 * gemma-3-27b-it has a 131k context window on Fireworks (same model the
 * project originally validated via OpenRouter as google/gemma-3-27b-it).
 */
export const gemmaModel = fireworks("accounts/fireworks/models/gemma-3-27b-it");

export const DEFAULT_TEMPERATURE = 0.2;
export const EXTRACTION_TEMPERATURE = 0.1;
