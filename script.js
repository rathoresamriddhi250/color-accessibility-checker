const textColor = document.getElementById("text");
const backgroundColor = document.getElementById("bg");
const preview = document.getElementById("preview");
const ratioOutput = document.getElementById("ratio");
const normalOutput = document.getElementById("normal");
const largeOutput = document.getElementById("large");

function getLuminance(hex) {
  const rgb = hex.match(/[0-9a-f]{2}/gi).map(value => parseInt(value, 16) / 255);
  const linear = rgb.map(channel =>
    channel <= 0.04045
      ? channel / 12.92
      : Math.pow((channel + 0.055) / 1.055, 2.4)
  );

  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function getContrastRatio(color1, color2) {
  const luminance1 = getLuminance(color1);
  const luminance2 = getLuminance(color2);
  const lighter = Math.max(luminance1, luminance2);
  const darker = Math.min(luminance1, luminance2);

  return (lighter + 0.05) / (darker + 0.05);
}

function updateResult(element, passes) {
  element.textContent = passes ? "PASS" : "FAIL";
  element.classList.toggle("fail", !passes);
}

function check() {
  const text = textColor.value;
  const background = backgroundColor.value;
  const ratio = getContrastRatio(text, background);

  preview.style.color = text;
  preview.style.backgroundColor = background;
  ratioOutput.textContent = ratio.toFixed(2);

  updateResult(normalOutput, ratio >= 4.5);
  updateResult(largeOutput, ratio >= 3);
}

textColor.addEventListener("input", check);
backgroundColor.addEventListener("input", check);

check();
