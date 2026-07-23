#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const ICONS_DIR = path.join(__dirname, '..', 'icons', 'file-icons', 'icons');
const OUTLINED_DIR = path.join(ICONS_DIR, 'outlined');
const GRADIENT_DIR = path.join(ICONS_DIR, 'gradient');

// Dusk palette for gradient variant
const GRADIENT_COLORS = {
  start: '#7eb8da',   // accent blue
  mid: '#b0a0c8',     // purple
  end: '#a0c098'      // green
};

fs.mkdirSync(OUTLINED_DIR, { recursive: true });
fs.mkdirSync(GRADIENT_DIR, { recursive: true });

const solidFiles = fs.readdirSync(ICONS_DIR).filter(f => f.endsWith('.svg') && !['outlined', 'gradient'].includes(f));

console.log(`Processing ${solidFiles.length} SVGs...`);

let outlinedCount = 0;
let gradientCount = 0;

for (const file of solidFiles) {
  const svg = fs.readFileSync(path.join(ICONS_DIR, file), 'utf8');

  // === OUTLINED VARIANT ===
  let outlined = svg;

  // Replace fill colors with stroke, keeping fill="none"
  // Handle fill="currentColor" -> stroke="currentColor"
  outlined = outlined.replace(/fill="currentColor"/g, 'stroke="currentColor" fill="none"');

  // Handle fill="#..." (hex colors) -> stroke="#..." fill="none"
  outlined = outlined.replace(/fill="(#[0-9a-fA-F]{3,8})"/g, 'stroke="$1" fill="none"');

  // Handle fill="rgb(...)" -> stroke="rgb(...)" fill="none"
  outlined = outlined.replace(/fill="(rgb\([^)]+\))"/g, 'stroke="$1" fill="none"');

  // Handle style="fill: ..." in inline styles
  outlined = outlined.replace(/fill:\s*(#[0-9a-fA-F]{3,8})/g, 'stroke: $1; fill: none');

  // Add stroke-width to elements that don't have it (if they now have stroke)
  // Only add to path, rect, circle, ellipse, polygon, polyline
  const shapeElements = ['path', 'rect', 'circle', 'ellipse', 'polygon', 'polyline'];
  for (const el of shapeElements) {
    // Add stroke-width="1" to elements with stroke but no stroke-width
    const regex = new RegExp(`(<${el}[^>]*stroke="[^"]+"[^>]*?)(?!stroke-width)(/>|>)`, 'g');
    outlined = outlined.replace(regex, (match, before, end) => {
      if (!before.includes('stroke-width')) {
        return before + ' stroke-width="1.5"' + end;
      }
      return match;
    });
  }

  // Preserve gradient fills in outlined version (don't convert gradient references)
  // Re-add fill="none" removal for elements using url(#gradient)
  outlined = outlined.replace(/stroke="url\(#([^)]+)\)" fill="none"/g, 'fill="url(#$1)" stroke="none"');

  fs.writeFileSync(path.join(OUTLINED_DIR, file), outlined);
  outlinedCount++;

  // === GRADIENT VARIANT ===
  let gradient = svg;

  // Check if SVG already has a <defs> section
  const hasDefs = gradient.includes('<defs>');
  const hasGradient = gradient.includes('linearGradient');

  if (!hasGradient) {
    // Add gradient definition
    const gradientDef = `<defs><linearGradient id="mishu-grad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${GRADIENT_COLORS.start}" stop-opacity="0.9"/><stop offset="50%" stop-color="${GRADIENT_COLORS.mid}" stop-opacity="0.85"/><stop offset="100%" stop-color="${GRADIENT_COLORS.end}" stop-opacity="0.8"/></linearGradient></defs>`;

    if (hasDefs) {
      // Insert gradient inside existing defs
      gradient = gradient.replace(/<defs>([\s\S]*?)<\/defs>/, `<defs>$1${gradientDef.replace(/<\/?defs>/g, '')}</defs>`);
    } else {
      // Add defs after opening svg tag
      gradient = gradient.replace(/(<svg[^>]*>)/, `$1${gradientDef}`);
    }

    // Replace solid fills with gradient
    gradient = gradient.replace(/fill="currentColor"/g, 'fill="url(#mishu-grad)"');
    gradient = gradient.replace(/fill="(#[0-9a-fA-F]{3,8})"/g, 'fill="url(#mishu-grad)"');
    gradient = gradient.replace(/fill="(rgb\([^)]+\))"/g, 'fill="url(#mishu-grad)"');

    // Keep text elements readable (white text on gradient)
    gradient = gradient.replace(/(<text[^>]*)(fill="url\(#mishu-grad\)")/g, '$1fill="#ffffff"');
  }

  fs.writeFileSync(path.join(GRADIENT_DIR, file), gradient);
  gradientCount++;
}

console.log(`Done!`);
console.log(`  Outlined: ${outlinedCount} SVGs -> ${OUTLINED_DIR}`);
console.log(`  Gradient: ${gradientCount} SVGs -> ${GRADIENT_DIR}`);
