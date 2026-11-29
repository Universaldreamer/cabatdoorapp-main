# Bihar Districts — Route Data Reference
# Use this to generate city hub pages and route pages programmatically

<!--
=============================================================
PROGRAMMATIC PAGE GENERATION GUIDE
-------------------------------------------------------------
For each row below, create:
  1. /cab-service-in-[city_slug]  (city hub page)
  2. /cab-from-[city_slug]-to-patna  (if not Patna itself)
  3. /cab-from-patna-to-[city_slug]  (return route)
  
Total minimum pages from this file: 38 city hubs + 74 Patna routes = 112 pages
Full cross-route matrix (38×38 minus duplicates) = 703 route pages
Recommended Phase 1: All Patna routes + top 10 city hubs = ~90 pages
=============================================================
-->

## All 38 Bihar District HQs

| city_name | city_slug | district | dist_from_patna_km | dzire_fare | highway | duration_hrs | airport_nearby |
|-----------|-----------|----------|--------------------|------------|---------|--------------|----------------|
| Patna | patna | Patna | 0 | — | — | — | JAY PRAKASH NARAYAN (PAT) |
| Gaya | gaya | Gaya | 100 | 1000 | NH-83 | 2.0 | GAYA INTL (GAY) |
| Muzaffarpur | muzaffarpur | Muzaffarpur | 75 | 750 | NH-28 | 1.5 | — |
| Darbhanga | darbhanga | Darbhanga | 128 | 1280 | NH-57 | 2.5 | DARBHANGA (DBR) |
| Bhagalpur | bhagalpur | Bhagalpur | 250 | 2500 | NH-80 | 4.5 | — |
| Motihari | motihari | East Champaran | 155 | 1550 | NH-28E | 3.0 | — |
| Bettiah | bettiah | West Champaran | 195 | 1950 | NH-727 | 3.5 | — |
| Chhapra | chhapra | Saran | 58 | 580 | NH-19 | 1.2 | — |
| Hajipur | hajipur | Vaishali | 28 | 400 | NH-19 | 0.5 | — |
| Muzaffarpur | muzaffarpur | Muzaffarpur | 75 | 750 | NH-28 | 1.5 | — |
| Samastipur | samastipur | Samastipur | 115 | 1150 | NH-28 | 2.0 | — |
| Begusarai | begusarai | Begusarai | 122 | 1220 | NH-31 | 2.2 | — |
| Sitamarhi | sitamarhi | Sitamarhi | 155 | 1550 | NH-77 | 3.0 | — |
| Siwan | siwan | Siwan | 145 | 1450 | NH-19 | 2.5 | — |
| Gopalganj | gopalganj | Gopalganj | 168 | 1680 | NH-28 | 3.0 | — |
| Arrah | arrah | Bhojpur | 62 | 620 | NH-30 | 1.2 | — |
| Sasaram | sasaram | Rohtas | 155 | 1550 | NH-2 | 2.5 | — |
| Buxar | buxar | Buxar | 125 | 1250 | NH-30 | 2.0 | — |
| Nalanda (Biharsharif) | biharsharif | Nalanda | 90 | 900 | NH-20 | 1.8 | — |
| Rajgir | rajgir | Nalanda | 103 | 1030 | NH-20 | 2.0 | — |
| Bodh Gaya | bodh-gaya | Gaya | 115 | 1150 | NH-83 | 2.2 | GAYA INTL (GAY) |
| Vaishali | vaishali | Vaishali | 57 | 570 | NH-19 | 1.0 | — |
| Munger | munger | Munger | 175 | 1750 | NH-80 | 3.2 | — |
| Jamalpur | jamalpur | Munger | 185 | 1850 | NH-80 | 3.5 | — |
| Jehanabad | jehanabad | Jehanabad | 70 | 700 | NH-83 | 1.3 | — |
| Aurangabad | aurangabad | Aurangabad | 155 | 1550 | NH-2 | 2.8 | — |
| Nawada | nawada | Nawada | 110 | 1100 | NH-20 | 2.0 | — |
| Kaimur (Bhabua) | bhabua | Kaimur | 225 | 2250 | NH-2 | 4.0 | — |
| Supaul | supaul | Supaul | 190 | 1900 | NH-57 | 3.5 | — |
| Madhubani | madhubani | Madhubani | 162 | 1620 | NH-57 | 3.0 | — |
| Purnia | purnia | Purnia | 240 | 2400 | NH-57 | 4.5 | — |
| Katihar | katihar | Katihar | 270 | 2700 | NH-31 | 5.0 | — |
| Kishanganj | kishanganj | Kishanganj | 320 | 3200 | NH-31 | 6.0 | — |
| Araria | araria | Araria | 280 | 2800 | NH-57 | 5.0 | — |
| Madhepura | madhepura | Madhepura | 185 | 1850 | NH-107 | 3.5 | — |
| Saharsa | saharsa | Saharsa | 185 | 1850 | NH-107 | 3.5 | — |
| Khagaria | khagaria | Khagaria | 150 | 1500 | NH-31 | 3.0 | — |
| Sheohar | sheohar | Sheohar | 160 | 1600 | NH-77 | 3.0 | — |
| Lakhisarai | lakhisarai | Lakhisarai | 145 | 1450 | NH-80 | 2.5 | — |
| Sheikhpura | sheikhpura | Sheikhpura | 120 | 1200 | NH-20 | 2.2 | — |
| Jamui | jamui | Jamui | 190 | 1900 | NH-333 | 3.5 | — |
| Banka | banka | Banka | 230 | 2300 | NH-333 | 4.0 | — |

---

## Priority Page Build Order

### Phase 1 — High priority (build first, highest search volume)
1. /cab-service-in-patna
2. /cab-service-in-gaya
3. /cab-service-in-muzaffarpur
4. /patna-airport-cab-service
5. /gaya-airport-cab-service
6. /cab-service-in-darbhanga
7. /cab-service-in-bhagalpur
8. /cab-service-in-motihari
9. /cab-service-in-begusarai
10. /bihar-buddhist-circuit-cab

### Phase 2 — Route matrix from Patna (high intent)
- /cab-from-patna-to-gaya
- /cab-from-patna-to-muzaffarpur
- /cab-from-patna-to-darbhanga
- /cab-from-patna-to-bodh-gaya
- /cab-from-patna-to-rajgir
- /cab-from-patna-to-nalanda  (→ /cab-from-patna-to-biharsharif)
- /cab-from-patna-to-vaishali
- /cab-from-patna-to-bhagalpur
- /cab-from-patna-to-motihari
- /cab-from-patna-to-chhapra
- /cab-from-patna-to-hajipur
- /cab-from-patna-to-sasaram
- /cab-from-patna-to-arrah
- /cab-from-patna-to-siwan
- /cab-from-patna-to-begusarai
(+ return routes for all of the above)

### Phase 3 — Cross-district routes
Muzaffarpur ↔ Darbhanga, Gaya ↔ Bodh Gaya,
Bhagalpur ↔ Purnia, Motihari ↔ Sitamarhi etc.

---

## Hindi Keyword Map — Bihar Cities

| City (English) | Primary Hindi Keyword | Secondary Keywords |
|----------------|----------------------|-------------------|
| Patna | पटना कैब | पटना टैक्सी, पटना में कैब बुकिंग |
| Gaya | गया कैब | गया टैक्सी सर्विस, गया में टैक्सी |
| Muzaffarpur | मुजफ्फरपुर कैब | मुजफ्फरपुर टैक्सी, मुजफ्फरपुर कैब बुकिंग |
| Darbhanga | दरभंगा कैब | दरभंगा टैक्सी, दरभंगा में कैब |
| Bhagalpur | भागलपुर कैब | भागलपुर टैक्सी सर्विस |
| Bodh Gaya | बोधगया कैब | बोधगया टैक्सी, बोधगया कैब बुकिंग |
| Motihari | मोतिहारी कैब | मोतिहारी टैक्सी |
| Vaishali | वैशाली कैब | वैशाली टैक्सी |
| Rajgir | राजगीर कैब | राजगीर टैक्सी |
| Nalanda | नालंदा कैब | नालंदा टैक्सी, नालंदा कैब बुकिंग |

### High-volume Hindi route queries to target:
- पटना से गया कैब
- पटना से मुजफ्फरपुर टैक्सी
- पटना से दरभंगा कैब
- पटना से बोधगया कैब
- गया से बोधगया टैक्सी
- पटना से वाराणसी कैब
- बिहार में सस्ती कैब
- पटना एयरपोर्ट कैब
- बिहार आउटस्टेशन टैक्सी
