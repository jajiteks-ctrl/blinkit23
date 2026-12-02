
import json
import requests
from pathlib import Path
from io import BytesIO
from PIL import Image, ImageFilter
from rembg import remove

INPUT_FILE = "products.json"
OUTPUT_DIR = Path("public/images/products")
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

with open(INPUT_FILE, "r", encoding="utf-8") as f:
    products = json.load(f)

for product in products:
    product_id = product["id"]
    image_url = product["image"]

    try:
        print(f"Processing: {product['name']}")

        response = requests.get(image_url, timeout=30)
        response.raise_for_status()

        original = Image.open(
            BytesIO(response.content)
        ).convert("RGBA")

        # Remove background
        cutout = remove(original).convert("RGBA")

        # HD resize
        cutout.thumbnail((1000, 1000), Image.Resampling.LANCZOS)

        # Add natural shadow
        alpha = cutout.getchannel("A")
        shadow_alpha = alpha.filter(
            ImageFilter.GaussianBlur(22)
        )

        shadow = Image.new(
            "RGBA", cutout.size, (0, 0, 0, 0)
        )
        shadow.putalpha(shadow_alpha.point(
            lambda p: int(p * 0.28)
        ))

        # Transparent canvas
        canvas = Image.new("RGBA", (1100, 1100), (0, 0, 0, 0))

        x = (1100 - cutout.width) // 2
        y = (1100 - cutout.height) // 2 - 10

        canvas.alpha_composite(shadow, (x + 8, y + 18))
        canvas.alpha_composite(cutout, (x, y))

        output_path = OUTPUT_DIR / f"{product_id}.png"
        canvas.save(output_path, "PNG", optimize=True)

        product["image"] = f"/images/products/{product_id}.png"

        print(f"Saved: {output_path}")

    except Exception as e:
        print(f"Failed: {product['name']} - {e}")

with open("updated_products.json", "w", encoding="utf-8") as f:
    json.dump(products, f, indent=4, ensure_ascii=False)

print("All products processed!")
