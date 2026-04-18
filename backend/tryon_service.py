"""
Virtual try-on service.

Uses the open-source IDM-VTON model on Hugging Face Spaces via the Gradio
client. Falls back to a mock side-by-side composite when HF_TOKEN is not
configured or the Space is unreachable.
"""

import logging
import os
import shutil
import uuid

from dotenv import load_dotenv
from PIL import Image, ImageDraw, ImageFont

load_dotenv()
log = logging.getLogger(__name__)

RESULT_DIR = os.path.join(os.path.dirname(__file__), "uploads", "results")
HF_TOKEN = os.getenv("HF_TOKEN", "").strip()
HF_SPACE = "yisol/IDM-VTON"
HF_SPACE_FALLBACK = "freddyaboulton/IDM-VTON"

CANVAS_WIDTH = 800
CANVAS_HEIGHT = 500

_gradio_client = None


def _get_gradio_client():
    """Lazy-init the Gradio client so it only connects when first needed."""
    global _gradio_client
    if _gradio_client is not None:
        return _gradio_client

    from gradio_client import Client

    token = HF_TOKEN or None
    for space in (HF_SPACE, HF_SPACE_FALLBACK):
        try:
            _gradio_client = Client(space, token=token)
            log.info("Connected to HF Space: %s", space)
            return _gradio_client
        except Exception as exc:
            log.warning("Failed to connect to %s: %s", space, exc)

    raise RuntimeError("Could not connect to any IDM-VTON Space")


def create_ai_tryon(user_photo_path: str, product_image_path: str) -> str:
    """Call IDM-VTON on Hugging Face to generate a real virtual try-on image."""
    from gradio_client import handle_file

    os.makedirs(RESULT_DIR, exist_ok=True)
    client = _get_gradio_client()

    result = client.predict(
        dict={
            "background": handle_file(user_photo_path),
            "layers": [],
            "composite": None,
        },
        garm_img=handle_file(product_image_path),
        garment_des="",
        is_checked=True,
        is_checked_crop=False,
        denoise_steps=30,
        seed=42,
        api_name="/tryon",
    )

    generated_path = result[0]
    result_filename = f"{uuid.uuid4().hex}.png"
    dest = os.path.join(RESULT_DIR, result_filename)
    shutil.copy2(generated_path, dest)
    log.info("AI try-on saved: %s", result_filename)
    return result_filename


def create_mock_tryon(user_photo_path: str, product_image_path: str, product_name: str) -> str:
    """Fallback: side-by-side composite of user photo and garment."""
    os.makedirs(RESULT_DIR, exist_ok=True)

    canvas = Image.new("RGB", (CANVAS_WIDTH, CANVAS_HEIGHT), (245, 245, 250))
    draw = ImageDraw.Draw(canvas)

    half_w = CANVAS_WIDTH // 2
    img_h = CANVAS_HEIGHT - 80

    try:
        user_img = Image.open(user_photo_path).convert("RGB")
        user_img = user_img.resize((half_w - 20, img_h), Image.LANCZOS)
        canvas.paste(user_img, (10, 10))
    except Exception:
        draw.rectangle([10, 10, half_w - 10, img_h + 10], fill=(200, 200, 220))
        draw.text((half_w // 2 - 30, img_h // 2), "Your Photo", fill=(100, 100, 100))

    try:
        prod_img = Image.open(product_image_path).convert("RGB")
        prod_img = prod_img.resize((half_w - 20, img_h), Image.LANCZOS)
        canvas.paste(prod_img, (half_w + 10, 10))
    except Exception:
        draw.rectangle([half_w + 10, 10, CANVAS_WIDTH - 10, img_h + 10], fill=(220, 200, 200))
        draw.text((half_w + half_w // 2 - 30, img_h // 2), "Garment", fill=(100, 100, 100))

    draw.line([(half_w, 10), (half_w, img_h + 10)], fill=(180, 180, 180), width=2)

    label = f"AI Virtual Try-On  |  {product_name}"
    try:
        font = ImageFont.truetype("arial.ttf", 18)
    except OSError:
        font = ImageFont.load_default()
    bbox = draw.textbbox((0, 0), label, font=font)
    text_w = bbox[2] - bbox[0]
    draw.text(((CANVAS_WIDTH - text_w) // 2, CANVAS_HEIGHT - 50), label, fill=(60, 60, 60), font=font)

    result_filename = f"{uuid.uuid4().hex}.jpg"
    result_path = os.path.join(RESULT_DIR, result_filename)
    canvas.save(result_path, "JPEG", quality=90)

    return result_filename


def create_tryon(user_photo_path: str, product_image_path: str, product_name: str) -> str:
    """
    Main entry point. Attempts real AI try-on via IDM-VTON; falls back to the
    mock composite if HF_TOKEN is missing or the Space call fails.

    Common server-side errors from the Space (e.g. IndexError) usually mean the
    model couldn't detect a human body in the uploaded photo.
    """
    if HF_TOKEN:
        try:
            return create_ai_tryon(user_photo_path, product_image_path)
        except Exception as exc:
            log.error("AI try-on failed, falling back to mock: %s", exc)

    return create_mock_tryon(user_photo_path, product_image_path, product_name)
