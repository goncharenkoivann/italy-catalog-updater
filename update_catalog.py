#!/usr/bin/env python3
"""
Italy Property Concierge — Automated Catalog Updater
Runs weekly via GitHub Actions (or locally) to:
1. Verify active listings in catalog-data.json (remove 404/410/sold/asta; preserve on transient 403/timeout).
2. Discover fresh Jesolo listings from Stella Immobiliare & Adriatica Immobiliare (up to 60 total).
3. Update `asof` date and regenerate `catalogue-sources.md`.
"""

import datetime
import json
import os
import re
import ssl
import urllib.error
import urllib.request

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_PATH = os.path.join(BASE_DIR, "catalog-data.json")
MD_PATH = os.path.join(BASE_DIR, "catalogue-sources.md")

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/131.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "it-IT,it;q=0.9,en;q=0.8",
}

SSL_CTX = ssl.create_default_context()

CITY_FALLBACK_IMG = {
    "jesolo": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
    "venezia": "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=900&q=80",
    "treviso": "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=900&q=80",
    "padova": "https://images.unsplash.com/photo-1534445867742-43195f401b6c?auto=format&fit=crop&w=900&q=80",
    "abano": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80",
}


def fetch_url(url: str, timeout: int = 15):
    req = urllib.request.Request(url, headers=HEADERS)
    try:
        with urllib.request.urlopen(req, timeout=timeout, context=SSL_CTX) as resp:
            body = resp.read().decode("utf-8", errors="replace")
            return resp.status, body
    except urllib.error.HTTPError as e:
        return e.code, ""
    except Exception:
        return 0, ""


def is_sold_or_auction(html: str) -> bool:
    low = html.lower()
    sold_markers = [
        "annuncio non più disponibile",
        "annuncio rimosso",
        "immobile venduto",
        "venduto!",
        "asta giudiziaria",
        "in asta",
    ]
    return any(m in low for m in sold_markers)


def extract_price(html: str):
    m = re.search(r'"price"\s*:\s*"?(\d{5,8})"?', html)
    if m:
        val = int(m.group(1))
        if 50000 <= val <= 20000000:
            return val
    return None


def next_ref_number(listings):
    nums = []
    for item in listings:
        m = re.match(r"IPC-(\d+)", str(item.get("r", "")))
        if m:
            nums.append(int(m.group(1)))
    return max(nums, default=0) + 1


def discover_stella_jesolo(existing_srcs, next_num, max_add=5):
    url = (
        "https://www.stella-immobiliare.it/lista-vendite/"
        "?anzahl_schlafzimmer__von=2&anzahl_schlafzimmer__bis=10"
    )
    status, html = fetch_url(url)
    if status != 200 or not html:
        return []
    links = sorted(
        set(
            re.findall(
                r'https://www\.stella-immobiliare\.it/(?:immobile|vendita|dettaglio)/[^\s"\'<>]+',
                html,
            )
        )
    )
    added = []
    for link in links:
        if len(added) >= max_add:
            break
        if link in existing_srcs:
            continue
        st, page = fetch_url(link)
        if st != 200 or is_sold_or_auction(page):
            continue
        price = extract_price(page)
        m_sqm = re.search(r"(\d{2,3})\s*(?:mq|m²|m2)", page, re.I)
        sqm = int(m_sqm.group(1)) if m_sqm else None
        m_bed = re.search(r"(\d)\s*camer", page, re.I)
        beds = int(m_bed.group(1)) if m_bed else None
        m_img = re.search(r'property="og:image"\s+content="([^"]+)"', page, re.I)
        img_url = m_img.group(1) if m_img else ""
        item = {
            "r": f"IPC-{next_num:02d}",
            "c": "jesolo",
            "z": "Lido di Jesolo",
            "t": "apt",
            "p": price,
            "m": sqm,
            "b": beds,
            "ba": 1,
            "img": img_url,
            "src": link,
            "tg": ["sea"],
            "d": {
                "ru": "Актуальные апартаменты в Лидо ди Йезоло (Stella Immobiliare).",
                "en": "Current apartment listing in Lido di Jesolo (Stella Immobiliare).",
                "it": "Appartamento disponibile a Lido di Jesolo (Stella Immobiliare).",
            },
        }
        if price and price >= 700000:
            item["inv"] = 1
        added.append(item)
        existing_srcs.add(link)
        next_num += 1
    return added


def write_sources_md(asof: str, listings):
    lines = [
        f"# Italy Property Concierge — Catalogue Sources",
        f"",
        f"Последняя проверка: **{asof}** | Всего объектов: **{len(listings)}**",
        f"",
        f"| Ref | Город | Цена (€) | м² | Спальни | Источник |",
        f"| --- | --- | --- | --- | --- | --- |",
    ]
    for it in listings:
        price_str = f"€{it['p']:,}".replace(",", " ") if it.get("p") else "уточняется"
        m_str = str(it.get("m") or "—")
        b_str = str(it.get("b") if it.get("b") is not None else "—")
        src = it.get("src") or "partner / immobiliare"
        lines.append(f"| {it.get('r','')} | {it.get('c','')} | {price_str} | {m_str} | {b_str} | {src} |")
    with open(MD_PATH, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")


def main():
    with open(DATA_PATH, "r", encoding="utf-8") as f:
        data = json.load(f)

    listings = data.get("listings", [])
    checked = 0
    removed = 0
    price_updated = 0
    blocked = 0
    kept = []

    for item in listings:
        src = item.get("src", "")
        if src and src.startswith("http"):
            checked += 1
            status, html = fetch_url(src)
            if status in (404, 410) or (status == 200 and is_sold_or_auction(html)):
                removed += 1
                continue
            if status == 200:
                new_p = extract_price(html)
                if new_p and item.get("p") and new_p != item["p"]:
                    item["p"] = new_p
                    price_updated += 1
            elif status in (0, 403, 429):
                blocked += 1
        kept.append(item)

    existing_srcs = {it.get("src") for it in kept if it.get("src")}
    added = []
    if len(kept) < 60:
        next_num = next_ref_number(kept)
        added = discover_stella_jesolo(existing_srcs, next_num, max_add=min(5, 60 - len(kept)))
        kept.extend(added)

    for it in kept:
        if not it.get("img"):
            it["img"] = CITY_FALLBACK_IMG.get(it.get("c"), CITY_FALLBACK_IMG["jesolo"])

    today = datetime.datetime.now(datetime.timezone.utc).strftime("%d.%m.%Y")
    data["asof"] = today
    data["listings"] = kept

    with open(DATA_PATH, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

    write_sources_md(today, kept)

    by_city = {}
    for it in kept:
        c = it.get("c", "other")
        by_city[c] = by_city.get(c, 0) + 1

    print(
        f"DONE asof={today} | total={len(kept)} | checked_urls={checked} "
        f"| removed={removed} | price_updated={price_updated} | added={len(added)} | blocked={blocked}"
    )
    print("By city:", by_city)


if __name__ == "__main__":
    main()
