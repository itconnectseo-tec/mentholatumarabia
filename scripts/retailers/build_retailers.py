#!/usr/bin/env python3
"""Builds src/components/redesign/wtb/retailers-data.json from the client's sheets.

Usage:
  python3 -I scripts/retailers/build_retailers.py \
      --tracker "Product_Availability_Tracker_-_Online__Offline.xlsx" \
      --hada "Hadalaboarabia_retailer_List_GCC.xlsx" \
      [--brands other_brands_sheet.xlsx]   # optional, see read_brand_lists()

What it does
- Starts from the retailer list approved in Figma (base-figma.json).
- Product Availability Tracker: which retailer sells which brand in which
  country, and the exact product page links. Only links marked "Confirmed"
  are used for "Visit Store"; TBC / Pending links are ignored.
- Hada Labo retailer list (GCC): every outlet that sells Hada Labo Tokyo.
  In those countries it replaces the old Hada Labo list.
- A retailer only shows for a brand it actually sells. Rows reported as
  "Enlisting ongoing", "Pending" or "Awaiting upload" mark the retailer
  "Coming soon" for that brand; inactive / not listed / unavailable rows
  are left out.
"""
import argparse, json, os, re
from collections import defaultdict
from urllib.parse import urlsplit, urlunsplit, parse_qsl, urlencode

import openpyxl

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "..", "src", "components", "redesign", "wtb", "retailers-data.json")

COUNTRY = {"KSA": "ksa", "UAE": "uae", "QATAR": "qatar", "Qatar": "qatar", "OMAN": "oman", "Oman": "oman",
           "KUWAIT": "kuwait", "Kuwait": "kuwait", "BAHRAIN": "bahrain", "Bahrain": "bahrain", "Jordan": "jordan",
           "Iraq": "iraq", "Morocco": "morocco", "Mauritius": "mauritius"}
BRAND = {"Deep Heat": "heat", "Deep Freeze": "freeze", "Deep Relief": "relief", "Rohto": "rohto", "Hada Labo Tokyo": "hada"}
MENTHOLATUM = ["heat", "freeze", "relief", "rohto"]
HADA_LIST_COUNTRIES = {"ksa", "uae", "qatar", "oman", "kuwait", "bahrain"}  # covered by the Hada Labo GCC sheet

# Sheet product name -> product slug on the site. Products the site doesn't
# have yet are left out (the retailer still shows for the brand).
PRODUCT_SLUG = {
    "Deep Heat Back Patch": "deep-heat-pain-relief-back-patch",
    "Deep Heat Max Strength": "deep-heat-max-strength",
    "Deep Heat Maximum Strength Rub": "deep-heat-max-strength",
    "Deep Heat Patch": "deep-heat-pain-relief-heat-patch",
    "Deep Heat Roll On": "deep-heat-muscle-massage-roll-on-lotion",
    "Deep Heat Rub": "deep-heat-rub",
    "Deep Heat Spray": "deep-heat-pain-relief-spray",
    "Deep Heat Eco Spray": "deep-heat-pain-relief-spray",
    "Deep Heat Warming Belt": "deep-heat-warming-belt",
    "Deep Freeze Cold Gel": "deep-freeze-cold-gel",
    "Deep Freeze Gel": "deep-freeze-cold-gel",
    "Deep Freeze Cold Patch": "deep-freeze-cold-patch",
    "Deep Freeze Patch": "deep-freeze-cold-patch",
    "Deep Freeze Cold Spray": "deep-freeze-cold-spray",
    "Deep Freeze Eco Spray": "deep-freeze-cold-spray",
    "Deep Freeze Glide-On Gel": "Deep Freeze Roll On | Glide-On Cooling Gel for Muscle Pain",
    "Deep Relief Gel": "deep-relief-anti-inflammatory-gel",
    "Deep Relief Dual Action Gel": "deep-relief-anti-inflammatory-gel",
    "Deep Relief Patch": "deep-relief-actiflex-patch",
    "Rohto Aqua Eye Drops": "rohto-aqua",
    "Rohto Cool Eye Drops": "rohto-cool",
    "Rohto Dry Aid Eye Drops": "rohto-dry-aid",
    "Absolute Smoothing & Moisturizing Cream": "absolute-smoothing-moisturizing-cream-d-n",
    "Day & Night Moisturising Cream": "absolute-smoothing-moisturizing-cream-d-n",
    "Anti-Aging Facial Sheet Mask": "anti-aging-facial-sheet-masks",
    "Anti-Aging Super Hydrator Lotion": "lotion-anti-aging-super-hydrator",
    "Lotion Anti-Aging Super Hydrator": "lotion-anti-aging-super-hydrator",
    "Anti-Aging Wrinkle Reducer Day Cream": "anti-aging-wrinkle-reducer-day-cream",
    "Deep Wrinkle Corrector Eye & Mouth Cream": "deep-wrinkle-corrector-eye-and-mouth-area-cream",
    "Express Glow & Anti-Stress Jelly Sheet Mask": "express-glow-anti-stress-jelly-sheet-mask",
    "Extreme Skin Regenerator Super Cream": "extreme-skin-regenerator-super-cream-n",
    "Gentle Hydrating Cleanser": "gentle-hydrating-cleanser",
    "Intense Hydrating Skin Plumping Gel": "intense-hydrating-skin-plumping-gel",
    "Skin Plumping Gel": "intense-hydrating-skin-plumping-gel",
    "Light Hydrator Sun Face Cream SPF50": "light-hydrator-sun-face-cream-spf-50-matt-look",
    "Lotion Intense Super Deep Hydrator": "lotion-intense-super-deep-hydrator",
    "Lotion No.1 Super Hydrator": "lotion-no1-super-hydrator",
    "Super Hydrator Lotion": "lotion-no1-super-hydrator",
    "Moisturising Facial Sheet Mask": "moisturizing-sheet-mask",
    "Moisturizing Sheet Mask": "moisturizing-sheet-mask",
    "Smoothing Anti-Fatigue Eye Cream": "smoothing-anti-fatigue-eye-cream",
    "Special Repair Treatment Night Cream": "special-repair-treatment-night-cream",
    "Super Moisturizing Sun Lotion SPF50": "super-moisturizer-sun-lotion-spf-50-fast-absorbing",
    "Ultra Firming Booster Cream-in-Milk": "ultra-firming-booster-cream-in-milk",
}

# Names as written in the sheets -> the one name shown on the site, per country.
ALIAS = {
    "ksa": {"Nahdi Online Pharmacy": "Nahdi Online Pharmacy", "Al Nadhi": "Nahdi Online Pharmacy", "Nahdi": "Nahdi Online Pharmacy",
            "DawaaOnline Pharmacy": "Al-Dawaa Pharmacy", "Ghaya Online Pharmacy": "Ghaya Pharmacy", "Lemon Online Pharmacy": "Lemon Pharmacy",
            "Orange Online Pharmacy": "Orange Pharmacy", "United Online Pharmacy": "United Pharmacy", "Whites Online Pharmacy": "Whites Pharmacy",
            "Zahret Elroda Online Pharmacy": "Zahret Elroda Pharmacy", "Noon Core": "Noon", "Hunger Station": "HungerStation"},
    "uae": {"Nahdi.com": "Nahdi", "Al Nahdi Group": "Nahdi", "Aster": "Aster Pharmacy", "Aster Online": "Aster Pharmacy", "Aster Group": "Aster Pharmacy",
            "Life Group": "Life Pharmacy", "Bin Sina (Rohto)": "Bin Sina Pharmacy", "Bin Sina Group": "Bin Sina Pharmacy", "Makkah": "Makkah Pharmacy",
            "SAHA JAMAL Pharmacy": "Saha Jamal Pharmacy", "Al Saha & Al Jamal": "Saha Jamal Pharmacy", "Nextdoor MED pharmacy": "Nextdoor Pharmacy",
            "BMG online": "BMG Pharmacy", "Ahalia Med": "Ahalia Pharmacy", "Al Ain Group": "Al Ain Pharmacy", "MumzWorld": "Mumzworld",
            "First Cry": "FirstCry", "Firstcry": "FirstCry", "Amazon Seller": "Amazon", "Store R us": "Storeus", "Watsons Website": "Watsons", "Carrefour UAE": "Carrefour", "HLT Arabia Website": "Hada Labo Tokyo Arabia"},
    "qatar": {"Kulud": "Kulud Pharmacy", "Al Razi Pharmacy (Website)": "Al Razi Pharmacy", "Al Razi Pharmacy (Snoonu)": "Al Razi on Snoonu",
              "Al Razi Pharmacy (Talabat)": "Al Razi on Talabat", "Gulf Technical & Trading Co. (Talabat)": "Gulf Technical on Talabat",
              "Al Kwather Pharmacy": "Al Kawather Pharmacy"},
    "oman": {"Talabat (via Taiba Pharmacy)": "Taiba Pharmacy on Talabat", "Talabat (via Taiba)": "Taiba Pharmacy on Talabat",
             "Talabat": "Muscat Pharmacy on Talabat", "Bin Sina Modern Pharmacy via Talabat": "Bin Sina on Talabat"},
    "kuwait": {"Al Hajery": "Al Hajery Pharmacy"},
    "bahrain": {"talabat.com": "Talabat", "ananinja.com": "Ninja", "minutes.noon.com": "Noon Minutes", "Ruyan": "Ruyan Pharmacy",
                "Jaffar pharmacy": "Jaffar Pharmacy", "Lulu": "Lulu Hypermarket", "Ansar": "Ansar Gallery"},
    "jordan": {"Global Health Pharmacy (offline)": "Global Health Pharmacy"},
    "iraq": {"Alshaheera (online & offline)": "Al Shaheera", "Vanilla (online & offline)": "Vanilla Cosmetics", "Wonder App & Website": "Wonder Beauties",
             "Feel 22": "Feel22", "Feel22 Iraq": "Feel22"},
    "morocco": {"Pharmacies": "Pharmacies nationwide", "Parapharmacies & beauty shops": "Parapharmacies & beauty shops"},
    "mauritius": {"The ShopWorks Mauritius": "The ShopWorks", "Livewell": "Livewell Pharmacies"},
}

ACTIVE_NEG = ("inactive", "not available", "not listed", "unavailable", "not launched", "product in transit")
SOON = ("enlisting", "pending", "awaiting")


def status_kind(status):
    s = (status or "").strip().lower()
    if not s:
        return "active"
    if any(k in s for k in ACTIVE_NEG):
        return "off"
    if any(k in s for k in SOON):
        return "soon"
    return "active"  # Available, Active, Online & Offline, OOS for now, listing reported…


TRACKING = re.compile(r"^(utm_|gclid|gbraid|gad_|srsltid|_pos|_sid|_ss|_psq|_psid|_fid|_v$|matchtype|device|adposition|placement|targetid)")


def clean_url(u):
    u = str(u).strip()
    p = urlsplit(u)
    q = [(k, v) for k, v in parse_qsl(p.query, keep_blank_values=True) if not TRACKING.match(k)]
    return urlunsplit((p.scheme, p.netloc, p.path, urlencode(q), p.fragment))


def home(u):
    p = urlsplit(u)
    return f"{p.scheme}://{p.netloc}/" if p.netloc else None


def guess_type(name, channel):
    n = name.lower()
    if "official" in n or "hadalabotokyo" in n or "hada labo tokyo arabia" in n:
        return "Official online store"
    if any(k in n for k in ("talabat", "snoonu", "keeta", "hungerstation", "instashop", "careem")):
        return "Delivery app"
    if any(k in n for k in ("ninja", "noon minutes")):
        return "Quick delivery app"
    if any(k in n for k in ("noon", "amazon", "mumzworld", "firstcry", "brands for less", "miswag", "dumyah")):
        return "Marketplace"
    if "centrepoint" in n:
        return "Department store"
    if any(k in n for k in ("clinic", "hospital", "centre", "center", "polyclinic")):
        return "Clinic"
    if any(k in n for k in ("watsons", "boots", "dr nutrition")):
        return "Health & beauty"
    if "centrepoint" in n:
        return "Department store"
    if any(k in n for k in ("carrefour", "lulu hyper", "hypermarket")):
        return "Hypermarket"
    if any(k in n for k in ("x-beauty", "gold apple", "faces", "nysaa", "beauty", "cosmetics", "shaheera", "feel22", "naay", "miraaya", "shopworks")):
        return "Beauty retailer"
    if "online pharmacy" in n:
        return "Online pharmacy"
    if any(k in n for k in ("pharm", "drug", "chemist", "apotec", "health", "medic", "care", "group", "med ")):
        return "Pharmacy"
    if any(k in n for k in ("store", "stores")):
        return "Pharmacy" if channel == "store" else "Online shop"
    return "Online shop" if channel == "online" else "Pharmacy"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--tracker", required=True)
    ap.add_argument("--hada", required=True)
    a = ap.parse_args()

    base = json.load(open(os.path.join(HERE, "base-figma.json")))
    countries = {c["code"]: c for c in base}

    # retailer state per country: name -> dict
    R = defaultdict(dict)

    def get(code, raw_name, channel="online"):
        name = ALIAS.get(code, {}).get(raw_name, raw_name).strip()
        if name not in R[code]:
            R[code][name] = {"name": name, "type": None, "channel": channel, "url": None,
                             "brands": set(), "soonBrands": set(), "logo": None}
        return R[code][name]

    def widen(r, channel):
        if r["channel"] != channel:
            r["channel"] = "both"

    # 1) Figma base: keep, but the Hada Labo list replaces Hada Labo in GCC
    for code, c in countries.items():
        for b in c["retailers"]:
            r = get(code, b["name"], b["channel"])
            r["type"], r["channel"], r["url"], r["logo"] = b["type"], b["channel"], b.get("url"), b.get("logo")
            brands = set(c["brands"])
            if code in HADA_LIST_COUNTRIES:
                brands.discard("hada")
            (r["soonBrands"] if b.get("soon") else r["brands"]).update(brands)

    # 2) Tracker: product rows
    wb = openpyxl.load_workbook(a.tracker, data_only=True)
    links = defaultdict(lambda: defaultdict(list))
    unmapped = set()
    kinds = defaultdict(lambda: defaultdict(set))  # (code, retailer) -> brand -> kinds reported
    for row in wb["All Countries"].iter_rows(min_row=5, values_only=True):
        if not row[0] or row[0] not in COUNTRY:
            continue
        code, brand = COUNTRY[row[0]], BRAND.get(row[1])
        retailer, status, link_status, url = row[5], row[6], row[7], row[8]
        if not brand or not retailer or retailer in ("Not Listed", "Pending", "Available", "OSS"):
            continue
        raw = str(retailer).strip()
        channel = "both" if "online & offline" in raw.lower() else "store" if "(offline)" in raw.lower() or raw == "Pharmacies" else "online"
        r = get(code, raw, channel)
        widen(r, channel) if r["type"] else None
        kind = status_kind(status)
        if kind == "active" and (link_status or "").strip().lower() == "no online link" and channel == "online":
            kind = "off"  # reported, but not actually sold online there
        kinds[(code, r["name"])][brand].add(kind)
        if url and str(url).startswith("http") and kind != "off" and not r["url"]:
            r["url"] = home(clean_url(url))
        if url and str(url).startswith("http") and (link_status or "").strip() == "Confirmed" and kind != "off":
            u = clean_url(url)
            slug = PRODUCT_SLUG.get(row[2])
            if slug:
                if not any(x["retailer"] == r["name"] for x in links[code][slug]):
                    links[code][slug].append({"retailer": r["name"], "url": u})
            else:
                unmapped.add(row[2])

    # The tracker is the latest word on the brands it reports for a retailer:
    # sold -> shows; only enlisting/pending -> "coming soon"; only off -> hidden.
    for (code, name), per in kinds.items():
        r = R[code][name]
        for b in list(r["brands"] | r["soonBrands"]):
            if b not in per:  # the tracker lists this retailer, but not for this brand
                r["brands"].discard(b); r["soonBrands"].discard(b)
        for b, ks in per.items():
            r["brands"].discard(b); r["soonBrands"].discard(b)
            if "active" in ks:
                r["brands"].add(b)
            elif "soon" in ks:
                r["soonBrands"].add(b)

    # 2b) Tracker: "Other retailers & comments" under each country sheet
    for ws in wb.worksheets[1:]:
        code = COUNTRY.get(ws.title)
        if not code:
            continue
        rows = list(ws.iter_rows(values_only=True))
        start = next((i for i, v in enumerate(rows) if v and v[0] and str(v[0]).startswith("Other retailers")), None)
        if start is None:
            continue
        for v in rows[start + 2:]:
            if not v or not v[0]:
                continue
            cells = list(v) + [None] * 5
            brand_txt, name = cells[0], cells[1]
            if not name:
                continue
            url = next((str(x) for x in cells[2:] if x and str(x).startswith("http")), None)
            channel_txt = cells[2] if cells[2] and not str(cells[2]).startswith("http") else ""
            bt = str(brand_txt).lower()
            brands = (set(MENTHOLATUM) & set(countries[code]["brands"])) if ("all mentholatum" in bt or bt.strip() == "mentholatum") else {k for t, k in BRAND.items() if t.lower() in bt}
            ch = str(channel_txt).lower()
            if "offline" in ch:
                channel = "store"
            elif any(k in ch for k in ("pharmac", "hyper", "super")):
                channel = "both" if url else "store"
            else:
                channel = "online"
            names = [s.strip() for s in str(name).split("&")] if code == "kuwait" and "&" in str(name) else [str(name).strip()]
            for nm in names:
                if nm in ("Retail & pharmacy network",) and code == "mauritius":
                    nm = "Livewell"
                r = get(code, nm, channel)
                if r["type"]:
                    widen(r, channel)
                if code != "bahrain" and (code, r["name"]) not in kinds and not r.get("_other"):
                    r["brands"] = set(); r["soonBrands"] = set()
                r["_other"] = True
                r["brands"].update(brands | ({"rohto"} if "(rohto)" in str(name).lower() else set()))
                if url and not r["url"]:
                    r["url"] = clean_url(url)

    # 3) Hada Labo outlets (GCC)
    wb2 = openpyxl.load_workbook(a.hada, data_only=True)
    for ws in wb2.worksheets:
        code = COUNTRY.get(ws.title)
        for v in ws.iter_rows(min_row=2, values_only=True):
            if not v or not v[0]:
                continue
            online = bool(v[1]) and "online" in str(v[1]).lower()
            r = get(code, str(v[0]).strip(), "online" if online else "store")
            if r["type"]:
                widen(r, "online" if online else "store")
            r["brands"].add("hada")
            r["soonBrands"].discard("hada")

    # Facts from the sheets' comments that the rows above don't carry
    mw = R["mauritius"].get("Livewell Pharmacies")
    if mw:  # "These pharmacies do not offer online sales"
        mw.update(type="Pharmacy", channel="store", url=None)

    # Assemble
    order = ["ksa", "uae", "qatar", "kuwait", "oman", "bahrain", "jordan", "iraq", "morocco", "mauritius"]
    out_c = []
    for code in order:
        c = countries[code]
        rs = []
        for r in R[code].values():
            soon = sorted(r["soonBrands"] - r["brands"])
            brands = sorted(r["brands"])
            if not brands and not soon:
                continue
            item = {"name": r["name"], "type": r["type"] or guess_type(r["name"], r["channel"]), "channel": r["channel"],
                    "url": r["url"], "brands": brands}
            if soon:
                item["soonBrands"] = soon
            if not brands:
                item["soon"] = True
            if r["logo"]:
                item["logo"] = r["logo"]
            rs.append(item)
        # online first, then shops with a link, then the rest; "coming soon" last
        rs.sort(key=lambda x: (bool(x.get("soon")), x["channel"] == "store", not x["url"]))
        cb = sorted({b for x in rs for b in x["brands"]}, key=lambda b: ["heat", "freeze", "relief", "rohto", "hada"].index(b))
        out_c.append({k: v for k, v in {"code": code, "name": c["name"], "fullName": c.get("fullName"), "nameAr": c["nameAr"],
                                         "brands": cb, "retailers": rs}.items() if v is not None})

    data = {"countries": out_c, "links": {k: dict(v) for k, v in links.items()}}
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
    print("written", os.path.relpath(OUT))
    for c in out_c:
        print(f'{c["code"]:9} brands={",".join(c["brands"]):30} retailers={len(c["retailers"])} links={sum(len(v) for v in data["links"].get(c["code"], {}).values())}')
    if unmapped:
        print("confirmed links for products not on the site:", sorted(unmapped))


if __name__ == "__main__":
    main()
