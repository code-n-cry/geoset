from PIL import Image, ImageDraw, ImageFont
import os

os.makedirs("icons", exist_ok=True)

sizes = [192, 512]
bg_color = "#4F46E5"
text_color = "#FFFFFF"

for size in sizes:
    img = Image.new("RGB", (size, size), bg_color)
    draw = ImageDraw.Draw(img)

    # Рисуем земной шар кругом
    margin = size // 8
    draw.ellipse(
        [margin, margin, size - margin, size - margin],
        fill="#4338CA",
        outline="#6366F1",
        width=max(2, size // 48)
    )

    # Пытаемся поставить emoji флаг/глобус
    text = "🌍"
    font_size = int(size * 0.45)
    font = None

    # Попытка найти шрифт с эмодзи
    for font_name in ["seguiemj", "Apple Color Emoji", "Noto Color Emoji"]:
        try:
            font = ImageFont.truetype(font_name, font_size)
            break
        except Exception:
            pass

    if font is None:
        font = ImageFont.load_default(size=font_size)

    bbox = draw.textbbox((0, 0), text, font=font)
    text_w = bbox[2] - bbox[0]
    text_h = bbox[3] - bbox[1]
    x = (size - text_w) / 2
    y = (size - text_h) / 2

    draw.text((x, y), text, font=font, embedded_color=True)

    img.save(f"icons/icon-{size}.png")

print("Иконки созданы")
