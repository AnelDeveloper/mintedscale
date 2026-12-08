# Ecosystem homepage media

Images used by `/en/ecosystem`. Every file is listed with where it came from.
Nothing is retouched beyond cropping, resizing and re-encoding to WebP.

## editorial/ — free-licensed photographs (not clients)

These sit in the hero, "For athletes & creators" and "For brands" slots. They
show no MintedScale client and the page does not present them as one. All three
are CC0 (public domain dedication), from Unsplash via Wikimedia Commons:
commercial use allowed and no attribution required, credited here anyway.

| File | Slot | Source | Photographer | Licence |
|---|---|---|---|---|
| `hero.webp` | Hero, 21:9 | [Runners in a race (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Runners_in_a_race_(Unsplash).jpg) | Braden Collum | CC0 |
| `talent.webp` | Athletes & creators, 4:5 | [The Ultimate Athlete (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:The_Ultimate_Athlete_(Unsplash).jpg) | Autumn Goodman | CC0 |
| `brands.webp` | Brands, 4:5 | [Luka Modric Croatia v Portugal 2 July 2026-153.jpg](https://commons.wikimedia.org/wiki/File:Luka_Modric_Croatia_v_Portugal_2_July_2026-153.jpg) | Bryan Berlin | CC BY-SA 4.0 |

`brands.webp` is Luka Modrić in Croatia's Nike kit at the 2026 World Cup,
cropped to 4:5 from the 3333×5000 original and scaled to 1440×1800. CC BY-SA
requires the credit, which the page shows under the photo together with
"Not affiliated with MintedScale". The hero shows
real, recognisable runners in university kit, so keep it editorial: never caption
it as a client, an athlete on the Platform, or an endorsement.

## joker/ — Joker Akademija (built by MintedScale Studio)

| File | Slot | Source |
|---|---|---|
| `athlete-gloves.webp` | Case study step 01 "The athlete", 4:5 | jokermma.com, `/img/photo/gloves.jpg` |
| `flow-app.webp` | Case study step 02 "The app", 4:5 | The home screen from the app's App Store screenshots, centred on its own `#120f0e` background |

## the-odds/ — THE ODDS × JOKER (THE ODDS' collection, not MintedScale's)

| File | Slot | Source |
|---|---|---|
| `flow-tees.webp` | Case study step 03 "The brand", 4:5 | Two THE ODDS product photos (Shopify CDN, `to_joker_majice_*`) on their own backdrop |

Step 03 says, in so many words, that Joker made this deal with THE ODDS
himself and MintedScale did not broker it: connecting athletes with brands is
what the Platform is for, not something MintedScale did here.

**Before this page goes public:** get written OK from THE ODDS to show their
product photography, and from Joker for his photo and the site screenshots. A
portfolio piece is normal practice for work MintedScale built; the brand's
imagery is theirs to grant.

## Not images: the Platform preview

The twenty profiles in the Platform preview (`src/lib/ecosystem/content.ts`)
are real public athletes and creators from the region (Bosnia and Herzegovina,
Serbia, Croatia, Slovenia) and four real brands. Regional creators were only
included if they have an English Wikipedia article and a freely licensed photo;
Mudja, Yasserstain, SerbianGamesBL and judoka Larisa Cerić qualify except for
the photo. None of them is on
MintedScale or connected to it, and the page says so on every profile. Each
profile shows only facts from its English Wikipedia article (checked
8 December 2026) and links to that article. There are no invented audience
numbers, rates or "open to" claims.

### `platform/` — profile pictures (400×400)

All from Wikimedia Commons, cropped to a square (logos placed on a bone
background, not altered). The credit is shown under each profile, as the
licences require; the full list is in `src/lib/ecosystem/content.ts`.

| File | Commons file | Author | Licence |
| --- | --- | --- | --- |
| tuka.webp | Amel_Tuka_at_the_2020_PSD_Bank_Meeting_in_Dusseldorf.jpg | Bob Ramsak | CC BY-SA 4.0 |
| pudar.webp | Lana_Pudar.png | Stockholm Environment Institute | CC BY 3.0 |
| dzeko.webp | 20150331_2026_AUT_BIH_2177_Edin_Džeko_(cropped).jpg | Ailura | CC BY-SA 3.0 AT |
| garnbret.webp | Janja_Garnbret_2017_(cropped).jpg | Henning Schlottmann | CC BY-SA 4.0 |
| doncic.webp | Luka_Dončić_and_Marines,_2026_(cropped).jpg | U.S. Embassy Ljubljana | Public domain |
| djokovic.webp | Novak_Djokovic_Paris_2024_Olympic_Games_(cropped).jpg | Andymiah | CC BY-SA 4.0 |
| nurkic.webp | Jusuf_Nurkić_2021.jpg | Erik Drost | CC BY 2.0 |
| jokic.webp | Nikola_Jokic_free_throw_(cropped).jpg | All-Pro Reels | CC BY-SA 2.0 |
| spanovic.webp | 2022-08-18_European_Championships_2022_–_Women's_Long_Jump_by_Sandro_Halank–011.jpg | Sandro Halank | CC BY-SA 4.0 |
| modric.webp | Luka_Modric_Croatia_v_Portugal_2_July_2026-055.jpg | Bryan Berlin | CC BY-SA 4.0 |
| pogacar.webp | 2022_Tour_of_Slovenia_(Stage_3,_Tadej_Pogačar_celebrating_victory_on_Celje_Castle_v2).jpg | Petar Milošević | CC BY-SA 4.0 |
| kalinic.webp | Tamara_Kalinic_at_82nd_Venice_International_Film_Festival-2.jpg | LucaFazPhoto | CC BY-SA 4.0 |
| vreco.webp | Mario_Vreco.jpg | Jelesije I | CC0 |
| bakaprase.webp | Baka_Prase_(2018).jpg | Dejan Dimić | CC BY-SA 3.0 |
| agadmator.webp | Agadmator.jpg | Antonio Radić | CC BY-SA 3.0 |
| slakonja.webp | PrepartyES-_Klemen_02_(portrait).jpeg | Pedro J Pacheco | CC BY-SA 4.0 |
| gymshark.webp | Gymshark_Office_Blythe_Valley.jpg (head office; no free logo exists) | daylon | CC BY-SA 4.0 |
| redbull.webp | Logo_of_Red_bull.svg | Red Bull GmbH | Public domain |
| nike.webp | Logo_NIKE.svg | Nike | Public domain |
| adidas.webp | Adidas_2022_logo.svg | Adidas | Public domain |

A free licence covers the photograph, not the person in it or the brand's
trademark: it does not give permission to suggest anyone endorses MintedScale.
That is why every profile says "not affiliated".

Before the page goes public:

- re-check the facts that change (clubs, titles, subscriber counts);
- if the profiles stay up long term, ask the people and brands for permission,
  or swap in talent who have actually signed up.

The six briefs below the profiles are still fictional and are labelled that
way on the page.
