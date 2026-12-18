"use strict";

const NEGATIVE_PROMPT = "blurry, low resolution, watermark, unwanted text, brand logos, brand names, trademarks, copyrighted characters, recognizable branded products, protected product designs, celebrity likeness, signature characters, distorted hands, extra fingers, deformed anatomy, overprocessed, oversaturated, duplicate objects, compression artifacts";
const STORAGE_KEY = "promptstudio.saved.v1";

const photography = {
  lifestyle: {
    environment: [
      "in a thoughtfully styled modern home with subtle lived-in details",
      "in a bright neighborhood studio with warm, welcoming textures",
      "against a softly blurred contemporary city setting",
      "in a calm, sunlit workspace with natural materials"
    ],
    cameras: ["shot on a 35mm lens", "captured with a 50mm f/1.8 lens", "shot on an 85mm portrait lens", "captured with a 24-70mm zoom lens"],
    angles: ["at eye level, capturing an authentic candid moment", "from a gentle high angle, with an inviting sense of context", "in a close-up detail shot focused on expressive gestures", "as a wide establishing shot that gives the scene room to breathe", "from a candid over-the-shoulder perspective", "in a natural three-quarter side view", "from a confident low camera angle", "in a quiet profile view with soft background depth", "as a medium shot from a natural standing viewpoint", "from a slightly elevated medium-wide perspective"],
    lighting: ["with soft natural window light wrapping gently around the subject", "in warm golden-hour light with a delicate rim highlight", "with balanced studio softbox lighting and natural-looking shadows", "under diffused overcast light for soft, true-to-life skin tones", "with moody chiaroscuro and carefully controlled highlights"],
    moods: ["with a warm, authentic editorial feel", "using clean, vibrant commercial color grading", "in a relaxed, understated minimalist aesthetic", "with warm earthy tones and natural skin texture", "composed with a polished, airy lifestyle mood"]
  },
  product: {
    environment: ["on a refined matte surface with restrained styling", "against a seamless warm neutral studio backdrop", "on a tactile stone plinth with subtle tonal contrast", "in a bright boutique setting with softly blurred details"],
    cameras: ["shot on a 50mm f/1.8 lens", "captured with a macro 100mm lens", "shot on an 85mm portrait lens", "captured with a 35mm prime lens"],
    angles: ["at eye level to showcase its distinctive silhouette", "from a precise high angle with carefully aligned edges", "in a close-up detail shot revealing its material and finish", "as a low-angle hero shot with confident visual presence", "from a classic three-quarter product angle", "in a straight-on front view with clean proportions", "from a crisp top-down product viewpoint", "in a side profile emphasizing its shape", "from a subtly elevated hero angle", "in a close three-quarter detail view"],
    lighting: ["with sculpted studio softbox lighting and gentle reflections", "in soft natural window light with delicate shadow falloff", "with diffused overcast light for clean, even color", "in warm golden-hour light with subtle rim highlights", "with moody chiaroscuro that defines the product's contours"],
    moods: ["with a clean minimalist aesthetic and precise color", "using vibrant commercial color grading with realistic texture", "in warm earthy tones for a crafted, tactile feel", "with a polished, premium editorial finish", "composed with generous visual breathing room"]
  },
  flatlay: {
    environment: ["arranged on a pale limestone tabletop with considered spacing", "on textured linen in a calm, tonal palette", "on a richly grained wooden surface with natural imperfections", "on a clean pastel paper backdrop with a few thoughtful props"],
    cameras: ["shot on a 35mm lens", "captured with a 50mm f/1.8 lens", "shot on a macro 100mm lens", "captured with a 24-70mm zoom lens"],
    angles: ["in a perfectly overhead flat lay with a balanced arrangement", "from a slight high angle, retaining a natural sense of depth", "in a close-up detail shot of the layered textures", "from a crisp top-down angle with graphic, tidy lines", "from a diagonal overhead viewpoint", "in a near-overhead macro detail view", "from an off-center bird's-eye perspective", "in a carefully elevated oblique flat lay", "from a close top-down angle emphasizing texture", "in a graphic overhead view with generous margins"],
    lighting: ["with soft natural window light casting gentle directional shadows", "in diffused overcast light for even, gentle color", "with studio softbox lighting and subtle form-defining shadows", "in warm golden-hour light for a tactile, sunlit finish", "with moody chiaroscuro and pools of focused light"],
    moods: ["with a clean, minimalist editorial aesthetic", "using vibrant commercial color grading and playful contrast", "in warm earthy tones with tactile detail", "with an airy, beautifully considered composition", "composed in a calm, understated visual rhythm"]
  },
  architecture: {
    environment: ["inside a serene contemporary interior with natural wood accents", "in a sculptural modern building framed by quiet surroundings", "in a sunlit room with considered furniture and tactile materials", "along a clean architectural facade with repeating geometry"],
    cameras: ["shot on a 24mm wide-angle lens", "captured with a 35mm architectural lens", "shot on a 50mm prime lens", "captured with a 24-70mm zoom lens"],
    angles: ["from a carefully corrected eye-level perspective", "from a low angle emphasizing elegant architectural lines", "as a wide establishing shot with balanced spatial depth", "from a high angle revealing the room's thoughtful layout", "in a one-point perspective along the architectural lines", "from a room corner showing layered spatial depth", "in a symmetrical, straight-on architectural view", "from a low oblique angle with clean verticals", "looking down a quiet interior sightline", "from an elevated viewpoint revealing the floor plan"],
    lighting: ["with soft natural window light and gentle interior shadows", "in warm golden-hour light grazing across the surfaces", "with diffused overcast light and even architectural detail", "with balanced studio lighting that preserves realistic materials", "in moody chiaroscuro emphasizing depth and form"],
    moods: ["with a calm, clean minimalist aesthetic", "in warm earthy tones and tactile natural textures", "with an airy editorial feel and precise vertical lines", "using polished, natural commercial color grading", "composed to feel spacious, quiet, and welcoming"]
  },
  food: {
    environment: ["on a rustic stone surface with a few fresh ingredients nearby", "on a warm wooden table styled for an intimate meal", "against a bright cafe counter with softly blurred surroundings", "on textured linen with an elegant, restrained setting"],
    cameras: ["shot on a 50mm f/1.8 lens", "captured with a macro 100mm lens", "shot on an 85mm portrait lens", "captured with a 35mm prime lens"],
    angles: ["from a deliciously revealing three-quarter angle", "in a perfectly overhead flat lay with artful spacing", "at table height for an intimate, inviting perspective", "in a close-up detail shot highlighting fresh texture", "from a gentle 45-degree elevated viewpoint", "in an overhead close-up of the plated details", "from a straight-on table-height camera angle", "at a low rim-level angle with appetizing depth", "from a diagonal three-quarter dining perspective", "in a softly elevated serving-table view"],
    lighting: ["with soft natural window light and a gentle directional shadow", "in warm golden-hour light that makes the ingredients glow", "with diffused overcast light for fresh, accurate color", "with studio softbox lighting and subtle glossy highlights", "in moody chiaroscuro for a rich, atmospheric finish"],
    moods: ["with warm earthy tones and appetizing natural color", "using vibrant commercial color grading and crisp detail", "with a clean, modern editorial aesthetic", "in a relaxed, generous, inviting mood", "composed with an airy food-magazine feel"]
  },
  nature: {
    environment: ["in a quiet meadow framed by distant rolling hills", "along a lush woodland path after a light rain", "beside a still alpine lake with layered mountain silhouettes", "across an open coastline with windswept natural textures"],
    cameras: ["shot on a 35mm lens", "captured with a 70-200mm telephoto lens", "shot on a 50mm f/1.8 lens", "captured with a 24-70mm zoom lens"],
    angles: ["at eye level among the natural details", "from a gentle high angle revealing the landscape's layers", "as a wide establishing shot with a generous sense of scale", "in a close-up detail shot of delicate organic textures", "from a low viewpoint among the grasses", "from an elevated overlook across the terrain", "at ground level with an immersive foreground", "from a distant eye-level telephoto viewpoint", "across the slope from a diagonal hillside angle", "from a horizon-level wide landscape perspective"],
    lighting: ["in warm golden-hour light with a subtle luminous rim", "under soft diffused overcast light and natural greens", "with gentle morning window-like light filtering through the scene", "in clear late-afternoon light with natural shadow detail", "with moody chiaroscuro beneath a dramatic clouded sky"],
    moods: ["with a calm, airy editorial feel", "in warm earthy tones and lifelike color", "using vibrant commercial grading while preserving natural detail", "with a quiet, clean minimalist composition", "composed to feel immersive, peaceful, and unhurried"]
  },
  abstract: {
    environment: ["against a layered backdrop of translucent colored material", "across a minimal surface with softly flowing shadows", "in a studio arrangement of sculptural geometric forms", "with subtle organic textures and a seamless tonal background"],
    cameras: ["shot on a macro 100mm lens", "captured with a 50mm f/1.8 lens", "shot on a 35mm prime lens", "captured with an 85mm portrait lens"],
    angles: ["from a precise overhead angle with bold graphic balance", "at eye level, giving the forms a sculptural presence", "in a close-up detail shot that reveals fine surface texture", "from a low angle with layered shapes in the foreground", "from an oblique overhead view of the forms", "in a low sculptural camera angle", "in a straight-on view of the geometric arrangement", "from an intimate macro perspective", "at a diagonal three-quarter viewpoint", "from a shallow elevated angle across the surface"],
    lighting: ["with colored studio softbox lighting and delicate gradients", "in soft diffused light with smooth, tactile transitions", "with crisp directional light and beautifully defined shadows", "in warm golden-hour light for translucent glowing edges", "with moody chiaroscuro and a rich tonal range"],
    moods: ["with a clean minimalist aesthetic and restrained color", "using vibrant commercial color grading and confident contrast", "in warm earthy tones with nuanced texture", "with an airy, modern editorial feel", "composed as a polished, versatile background image"]
  }
};

const aspectDescriptions = {
  "16:9": "wide 16:9 landscape framing",
  "9:16": "vertical 9:16 portrait framing",
  "1:1": "balanced 1:1 square framing",
  "3:2": "classic 3:2 photographic framing"
};
const lightingVariations = [
  "with softly graduated highlights and natural shadow detail",
  "with delicate reflected fill keeping shadow areas open",
  "with a gentle edge highlight separating the subject",
  "with restrained contrast and smooth tonal transitions",
  "with subtle light falloff adding a sense of depth",
  "with nuanced highlights preserving fine surface detail",
  "with a soft bounce fill for a natural, dimensional finish",
  "with balanced exposure and believable ambient light",
  "with refined shadow shaping and lifelike color",
  "with luminous midtones and softly controlled contrast"
];
const compositionVariations = [
  "following a considered rule-of-thirds composition",
  "with clean, confident lines and visual hierarchy",
  "using an elegant balance of detail and open space",
  "with a refined editorial crop and strong focal order",
  "keeping the frame uncluttered and immediately readable",
  "with a natural visual flow from foreground to subject",
  "using subtle symmetry and carefully balanced proportions",
  "with a crisp, contemporary art-directed arrangement",
  "keeping supporting details quiet and purposeful",
  "with a versatile composition suited to commercial design"
];
const categoryLabels = {
  lifestyle: "Gaya hidup", product: "Produk", flatlay: "Flat lay",
  architecture: "Arsitektur", food: "Makanan & minuman", nature: "Alam", abstract: "Abstrak"
};

const form = document.querySelector("#generator-form");
const subjectInput = document.querySelector("#subject");
const categorySelect = document.querySelector("#category");
const aspectSelect = document.querySelector("#aspect");
const copySpaceInput = document.querySelector("#copy-space");
const negativeInput = document.querySelector("#negative-prompt");
const referenceInput = document.querySelector("#reference-image");
const referencePreview = document.querySelector("#reference-preview");
const uploadPlaceholder = document.querySelector("#upload-placeholder");
const chooseImageButton = document.querySelector("#choose-image-button");
const removeImageButton = document.querySelector("#remove-image-button");
const referenceDetails = document.querySelector("#reference-details");
const referenceFilename = document.querySelector("#reference-filename");
const referencePalette = document.querySelector("#reference-palette");
const referenceStatus = document.querySelector("#reference-status");
const promptList = document.querySelector("#prompt-list");
const savedList = document.querySelector("#saved-list");
const countBadge = document.querySelector("#result-count");
const generatedTabCount = document.querySelector("#generated-tab-count");
const savedTabCount = document.querySelector("#saved-tab-count");
const downloadButton = document.querySelector("#download-button");
const clearGeneratedButton = document.querySelector("#clear-generated-button");
const savedActions = document.querySelector("#saved-actions");
const toast = document.querySelector("#toast");

let variationCount = 3;
let prompts = [];
let savedPrompts = loadSavedPrompts();
let activeTab = "generated";
let toastTimer;
let imageReference = null;

function loadSavedPrompts() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(stored)) return [];
    return stored.filter((item) => item && typeof item.id === "string" && typeof item.text === "string");
  } catch (error) {
    console.error("Could not load saved prompts from localStorage.", error);
    return [];
  }
}

function persistSavedPrompts() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedPrompts));
    return true;
  } catch (error) {
    console.error("Could not save prompts to localStorage.", error);
    showToast("Prompt tidak dapat disimpan di perangkat ini.");
    return false;
  }
}

function pick(items, index, offset) {
  return items[(index + offset) % items.length];
}

function createPrompts(subject, category, aspect, count, includeCopySpace, includeNegative, referencePalette) {
  const data = photography[category];
  return Array.from({ length: count }, (_, index) => {
    const angle = pick(data.angles, index, 0);
    const lighting = `${pick(data.lighting, index, 0)}, ${lightingVariations[index]}`;
    const mood = `${pick(data.moods, index, 0)}, ${compositionVariations[index]}`;
    const environment = pick(data.environment, index, 0);
    const camera = pick(data.cameras, index, 0);
    const referenceStyle = referencePalette.length
      ? `. Use the uploaded image as a visual reference, guided by a ${referencePalette.map((color) => color.name).join(", ")} color palette; preserve its overall mood while focusing on the described subject`
      : "";
    const copySpace = includeCopySpace
      ? ["Leave generous negative space on the left for text overlay.", "Keep clear negative space on the right for a designer's text.", "Preserve uncluttered negative space across the upper third for copy.", "Leave balanced open space beside the subject for flexible text placement."][index % 4]
      : "";
    const text = `A polished stock photograph of ${subject}, ${angle}, ${environment}, ${lighting}, ${mood}, ${camera}, ${aspectDescriptions[aspect]}${referenceStyle}${copySpace ? `. ${copySpace}` : ""}. Natural, realistic details, commercially versatile and thoughtfully art-directed.`;
    return {
      id: createId(),
      text,
      negative: includeNegative ? NEGATIVE_PROMPT : "",
      category: categoryLabels[category],
      aspect,
      createdAt: new Date().toISOString()
    };
  });
}

function colorName([red, green, blue]) {
  const r = red / 255;
  const g = green / 255;
  const b = blue / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  const lightness = (max + min) / 2;
  const saturation = delta === 0 ? 0 : delta / (1 - Math.abs(2 * lightness - 1));

  if (saturation < 0.16) {
    if (lightness > 0.88) return "ivory";
    if (lightness > 0.68) return "soft gray";
    if (lightness > 0.38) return "slate gray";
    return "charcoal";
  }

  let hue;
  if (max === r) hue = ((g - b) / delta) % 6;
  else if (max === g) hue = (b - r) / delta + 2;
  else hue = (r - g) / delta + 4;
  hue = (hue * 60 + 360) % 360;

  if (hue < 12 || hue >= 345) return lightness < 0.42 ? "deep burgundy" : "warm red";
  if (hue < 32) return "terracotta";
  if (hue < 48) return "warm amber";
  if (hue < 68) return "golden yellow";
  if (hue < 95) return "olive green";
  if (hue < 145) return "leaf green";
  if (hue < 175) return "sage teal";
  if (hue < 200) return "soft cyan";
  if (hue < 250) return "ocean blue";
  if (hue < 280) return "indigo";
  if (hue < 315) return "muted violet";
  return "dusty rose";
}

function extractReferencePalette(image) {
  const canvas = document.createElement("canvas");
  const scale = Math.min(1, 64 / Math.max(image.naturalWidth, image.naturalHeight));
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("Canvas is not available in this browser.");
  context.drawImage(image, 0, 0, canvas.width, canvas.height);

  const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
  const buckets = new Map();
  for (let index = 0; index < pixels.length; index += 4) {
    if (pixels[index + 3] < 128) continue;
    const red = pixels[index];
    const green = pixels[index + 1];
    const blue = pixels[index + 2];
    const key = `${red >> 4}-${green >> 4}-${blue >> 4}`;
    const bucket = buckets.get(key) || { red: 0, green: 0, blue: 0, count: 0 };
    bucket.red += red;
    bucket.green += green;
    bucket.blue += blue;
    bucket.count += 1;
    buckets.set(key, bucket);
  }

  const colors = Array.from(buckets.values())
    .sort((first, second) => second.count - first.count)
    .map((bucket) => [
      Math.round(bucket.red / bucket.count),
      Math.round(bucket.green / bucket.count),
      Math.round(bucket.blue / bucket.count)
    ]);
  return Array.from(new Map(colors.map((rgb) => [colorName(rgb), rgb])).entries())
    .slice(0, 3)
    .map(([name, rgb]) => ({
      name,
      hex: `#${rgb.map((value) => value.toString(16).padStart(2, "0")).join("")}`
    }));
}

function clearImageReference() {
  if (imageReference && imageReference.url) URL.revokeObjectURL(imageReference.url);
  imageReference = null;
  referenceInput.value = "";
  referencePreview.removeAttribute("src");
  referencePreview.hidden = true;
  uploadPlaceholder.hidden = false;
  removeImageButton.hidden = true;
  referenceDetails.hidden = true;
  referencePalette.replaceChildren();
  referenceStatus.textContent = "Warna dan nuansa gambar akan jadi acuan prompt; isi subjek secara manual.";
}

function showImageReference(file) {
  if (!file.type.startsWith("image/")) {
    showToast("Pilih file gambar yang valid.");
    return;
  }
  if (file.size > 15 * 1024 * 1024) {
    showToast("Ukuran gambar maksimal 15 MB.");
    return;
  }

  clearImageReference();
  const url = URL.createObjectURL(file);
  imageReference = { url, palette: null };
  const currentReference = imageReference;
  referencePreview.src = url;
  referencePreview.hidden = false;
  uploadPlaceholder.hidden = true;
  removeImageButton.hidden = false;
  referenceDetails.hidden = false;
  referenceFilename.textContent = file.name;
  referencePalette.replaceChildren();
  referenceStatus.textContent = "Sedang membaca warna gambar di perangkat ini...";

  referencePreview.onload = () => {
    if (imageReference !== currentReference) return;
    try {
      const palette = extractReferencePalette(referencePreview);
      if (!palette.length) throw new Error("No usable colors found in the selected image.");
      imageReference.palette = palette;
      referencePalette.replaceChildren(...palette.map((color) => {
        const swatch = document.createElement("span");
        swatch.className = "palette-swatch";
        swatch.title = color.name;
        swatch.setAttribute("aria-label", color.name);
        swatch.style.backgroundColor = color.hex;
        return swatch;
      }));
      referenceStatus.textContent = `Palet warna (${palette.map((color) => color.name).join(", ")}) siap digunakan sebagai acuan prompt.`;
    } catch (error) {
      console.error("Could not analyze the reference image.", error);
      imageReference.palette = null;
      referenceStatus.textContent = "Gambar tidak dapat dianalisis. Coba file gambar lain.";
      showToast("Gambar tidak dapat dianalisis. Coba file lain.");
    }
  };
  referencePreview.onerror = () => {
    if (imageReference !== currentReference) return;
    console.error("Could not load the selected reference image.");
    clearImageReference();
    showToast("Gambar tidak dapat dibuka. Coba file lain.");
  };
}

function createId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

function renderCard(prompt, index, isSavedView) {
  const card = document.createElement("article");
  card.className = "prompt-card";

  const top = document.createElement("div");
  top.className = "prompt-card-top";
  const number = document.createElement("span");
  number.className = "prompt-number";
  number.textContent = `PROMPT ${String(index + 1).padStart(2, "0")}`;
  const tags = document.createElement("div");
  tags.className = "prompt-tags";
  [prompt.category, prompt.aspect].forEach((value) => {
    const tag = document.createElement("span");
    tag.className = "prompt-tag";
    tag.textContent = value;
    tags.append(tag);
  });
  top.append(number, tags);

  const text = document.createElement("p");
  text.className = "prompt-text";
  text.textContent = prompt.text;
  card.append(top, text);

  if (prompt.negative) {
    const negative = document.createElement("p");
    negative.className = "negative-text";
    const label = document.createElement("span");
    label.className = "negative-label";
    label.textContent = "Hindari: ";
    negative.append(label, document.createTextNode(prompt.negative));
    card.append(negative);
  }

  const actions = document.createElement("div");
  actions.className = "card-actions";
  actions.append(createActionButton("Salin prompt", "▢", () => copyText(prompt.text)));
  if (prompt.negative) {
    actions.append(createActionButton("Salin prompt negatif", "▢", () => copyText(prompt.negative)));
  }
  if (isSavedView) {
    actions.append(createActionButton("Hapus", "×", () => removeSavedPrompt(prompt.id)));
  } else {
    const alreadySaved = savedPrompts.some((item) => item.id === prompt.id);
    const saveButton = createActionButton(alreadySaved ? "Tersimpan" : "Simpan / Tandai sudah dipakai", "♡", () => savePrompt(prompt));
    saveButton.classList.add("save-button");
    saveButton.disabled = alreadySaved;
    actions.append(saveButton);
  }
  card.append(actions);
  return card;
}

function createActionButton(label, icon, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "card-button";
  const iconSpan = document.createElement("span");
  iconSpan.setAttribute("aria-hidden", "true");
  iconSpan.textContent = icon;
  button.append(iconSpan, document.createTextNode(` ${label}`));
  button.addEventListener("click", onClick);
  return button;
}

function renderPrompts() {
  promptList.replaceChildren();
  if (prompts.length) {
    prompts.forEach((prompt, index) => promptList.append(renderCard(prompt, index, false)));
  } else {
    promptList.append(createEmptyState("✳", "Semua berawal dari sebuah ide.", "Masukkan subjek lalu tekan tombol buat prompt. Ide foto stok Anda siap dikembangkan."));
  }
  countBadge.textContent = String(prompts.length);
  generatedTabCount.textContent = String(prompts.length);
  downloadButton.disabled = prompts.length === 0;
  clearGeneratedButton.disabled = prompts.length === 0;
}

function renderSavedPrompts() {
  savedList.replaceChildren();
  if (savedPrompts.length) {
    savedPrompts.forEach((prompt, index) => savedList.append(renderCard(prompt, index, true)));
  } else {
    savedList.append(createEmptyState("♡", "Belum ada prompt tersimpan.", "Simpan prompt favorit agar mudah ditemukan lagi nanti."));
  }
  savedTabCount.textContent = String(savedPrompts.length);
  savedActions.hidden = savedPrompts.length === 0;
}

function createEmptyState(icon, title, description) {
  const state = document.createElement("div");
  state.className = "empty-state";
  const symbol = document.createElement("span");
  symbol.className = "empty-icon";
  symbol.setAttribute("aria-hidden", "true");
  symbol.textContent = icon;
  const heading = document.createElement("h3");
  heading.textContent = title;
  const copy = document.createElement("p");
  copy.textContent = description;
  state.append(symbol, heading, copy);
  return state;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2200);
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const temporary = document.createElement("textarea");
      temporary.value = text;
      temporary.setAttribute("readonly", "");
      temporary.style.position = "fixed";
      temporary.style.opacity = "0";
      document.body.append(temporary);
      temporary.select();
      const copied = document.execCommand("copy");
      temporary.remove();
      if (!copied) throw new Error("Clipboard copy command was rejected.");
    }
    showToast("Disalin!");
  } catch (error) {
    console.error("Could not copy prompt to clipboard.", error);
    showToast("Gagal menyalin. Silakan coba lagi.");
  }
}

function savePrompt(prompt) {
  if (savedPrompts.some((item) => item.id === prompt.id)) return;
  savedPrompts = [prompt, ...savedPrompts];
  if (persistSavedPrompts()) {
    renderSavedPrompts();
    renderPrompts();
    showToast("Prompt berhasil disimpan.");
  } else {
    savedPrompts = savedPrompts.filter((item) => item.id !== prompt.id);
  }
}

function removeSavedPrompt(id) {
  const previous = savedPrompts;
  savedPrompts = savedPrompts.filter((item) => item.id !== id);
  if (!persistSavedPrompts()) {
    savedPrompts = previous;
    return;
  }
  renderSavedPrompts();
  renderPrompts();
  showToast("Prompt berhasil dihapus.");
}

document.querySelectorAll(".segment").forEach((button) => {
  button.addEventListener("click", () => {
    variationCount = Number(button.dataset.count);
    document.querySelectorAll(".segment").forEach((segment) => {
      segment.setAttribute("aria-pressed", String(segment === button));
    });
  });
});

chooseImageButton.addEventListener("click", () => referenceInput.click());
referenceInput.addEventListener("change", () => {
  const file = referenceInput.files && referenceInput.files[0];
  if (file) showImageReference(file);
});
removeImageButton.addEventListener("click", clearImageReference);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const enteredSubject = subjectInput.value.trim();
  if (!enteredSubject && !imageReference) {
    showToast("Isi tema/subjek atau unggah gambar referensi terlebih dahulu.");
    subjectInput.focus();
    return;
  }
  if (imageReference && !imageReference.palette) {
    showToast("Tunggu sampai gambar selesai dianalisis.");
    return;
  }
  const subject = enteredSubject || "the main subject shown in the uploaded reference image";
  prompts = createPrompts(subject, categorySelect.value, aspectSelect.value, variationCount, copySpaceInput.checked, negativeInput.checked, imageReference ? imageReference.palette : []);
  renderPrompts();
  if (activeTab !== "generated") setActiveTab("generated");
});

function setActiveTab(tab) {
  activeTab = tab;
  const generated = tab === "generated";
  document.querySelector("#generated-tab").classList.toggle("active", generated);
  document.querySelector("#generated-tab").setAttribute("aria-selected", String(generated));
  document.querySelector("#saved-tab").classList.toggle("active", !generated);
  document.querySelector("#saved-tab").setAttribute("aria-selected", String(!generated));
  promptList.hidden = !generated;
  savedList.hidden = generated;
}

document.querySelector("#generated-tab").addEventListener("click", () => setActiveTab("generated"));
document.querySelector("#saved-tab").addEventListener("click", () => setActiveTab("saved"));

clearGeneratedButton.addEventListener("click", () => {
  if (!prompts.length || !window.confirm("Hapus semua hasil prompt? Prompt yang tersimpan tidak akan ikut terhapus.")) return;
  prompts = [];
  renderPrompts();
  showToast("Semua hasil prompt berhasil dihapus.");
});

document.querySelector("#clear-saved-button").addEventListener("click", () => {
  if (!savedPrompts.length || !window.confirm("Hapus semua prompt yang tersimpan?")) return;
  const previous = savedPrompts;
  savedPrompts = [];
  if (!persistSavedPrompts()) {
    savedPrompts = previous;
    return;
  }
  renderSavedPrompts();
  renderPrompts();
  showToast("Semua prompt tersimpan berhasil dihapus.");
});

downloadButton.addEventListener("click", () => {
  if (!prompts.length) return;
  const contents = prompts.map((prompt, index) => {
    const negative = prompt.negative ? `\nPrompt negatif: ${prompt.negative}` : "";
    return `PROMPT ${index + 1} (${prompt.category}, ${prompt.aspect})\n${prompt.text}${negative}`;
  }).join("\n\n---\n\n");
  const blob = new Blob([contents], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "stock-photo-prompts.txt";
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
});

renderPrompts();
renderSavedPrompts();
