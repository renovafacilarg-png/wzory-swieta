// Numery i wartości RGB: https://raw.githubusercontent.com/kohsuke/dmc-cross-stitch/master/src/main/resources/dmc-floss.csv
// Polskie nazwy opisują odcienie. Próbki ekranowe są przybliżeniem.
const DMC = [
  [
    "3713",
    "Łososiowy (odcień bardzo jasny)",
    "#ffe2e2"
  ],
  [
    "761",
    "Łososiowy (odcień jasny)",
    "#ffc9c9"
  ],
  [
    "760",
    "Łososiowy",
    "#f5adad"
  ],
  [
    "3712",
    "Łososiowy (odcień średni)",
    "#f18787"
  ],
  [
    "3328",
    "Łososiowy (odcień ciemny)",
    "#e36d6d"
  ],
  [
    "347",
    "Łososiowy (odcień bardzo ciemny)",
    "#bf2d2d"
  ],
  [
    "353",
    "Brzoskwiniowy",
    "#fed7cc"
  ],
  [
    "352",
    "Koralowy (odcień jasny)",
    "#fd9c97"
  ],
  [
    "351",
    "Koralowy",
    "#e96a67"
  ],
  [
    "350",
    "Koralowy (odcień średni)",
    "#e04848"
  ],
  [
    "349",
    "Koralowy (odcień ciemny)",
    "#d21035"
  ],
  [
    "817",
    "Koralowa czerwień (odcień bardzo ciemny)",
    "#bb051f"
  ],
  [
    "3708",
    "Melonowy (odcień jasny)",
    "#ffcbd5"
  ],
  [
    "3706",
    "Melonowy (odcień średni)",
    "#ffadbc"
  ],
  [
    "3705",
    "Melonowy (odcień ciemny)",
    "#ff7992"
  ],
  [
    "3801",
    "Melonowy (odcień bardzo ciemny)",
    "#e74967"
  ],
  [
    "666",
    "Jaskrawa czerwień",
    "#e31d42"
  ],
  [
    "321",
    "Czerwony",
    "#c72b3b"
  ],
  [
    "304",
    "Czerwony (odcień średni)",
    "#b71f33"
  ],
  [
    "498",
    "Czerwony (odcień ciemny)",
    "#a7132b"
  ],
  [
    "816",
    "Granatowa czerwień",
    "#970b23"
  ],
  [
    "815",
    "Granatowa czerwień (odcień średni)",
    "#87071f"
  ],
  [
    "814",
    "Granatowa czerwień (odcień ciemny)",
    "#7b001b"
  ],
  [
    "894",
    "Goździkowy (odcień bardzo jasny)",
    "#ffb2bb"
  ],
  [
    "893",
    "Goździkowy (odcień jasny)",
    "#fc90a2"
  ],
  [
    "892",
    "Goździkowy (odcień średni)",
    "#ff798c"
  ],
  [
    "891",
    "Goździkowy (odcień ciemny)",
    "#ff5773"
  ],
  [
    "818",
    "Pudrowy róż",
    "#ffdfd9"
  ],
  [
    "957",
    "Pelargoniowy (odcień blady)",
    "#fdb5b5"
  ],
  [
    "956",
    "Pelargoniowy",
    "#ff9191"
  ],
  [
    "963",
    "Przygaszony róż (odcień najjaśniejszy)",
    "#ffd7d7"
  ],
  [
    "3716",
    "Przygaszony róż (odcień jasny pośredni)",
    "#ffbdbd"
  ],
  [
    "962",
    "Przygaszony róż (odcień średni)",
    "#e68a8a"
  ],
  [
    "961",
    "Przygaszony róż (odcień ciemny)",
    "#cf7373"
  ],
  [
    "3833",
    "Malinowy (odcień jasny)",
    "#ea8699"
  ],
  [
    "3832",
    "Malinowy (odcień średni)",
    "#db556e"
  ],
  [
    "3831",
    "Malinowy (odcień ciemny)",
    "#b32f48"
  ],
  [
    "777",
    "Malinowy (odcień bardzo ciemny)",
    "#913546"
  ],
  [
    "819",
    "Pudrowy róż (odcień jasny)",
    "#ffeeeb"
  ],
  [
    "3326",
    "Różany (odcień jasny)",
    "#fbadb4"
  ],
  [
    "776",
    "Różowy (odcień średni)",
    "#fcb0b9"
  ],
  [
    "899",
    "Różany (odcień średni)",
    "#f27688"
  ],
  [
    "335",
    "Różany",
    "#ee546e"
  ],
  [
    "326",
    "Różany (odcień bardzo ciemny)",
    "#b33b4b"
  ],
  [
    "151",
    "Przygaszony róż (odcień bardzo jasny)",
    "#f0ced4"
  ],
  [
    "3354",
    "Przygaszony róż (odcień jasny)",
    "#e4a6ac"
  ],
  [
    "3733",
    "Przygaszony róż",
    "#e8879b"
  ],
  [
    "3731",
    "Przygaszony róż (odcień bardzo ciemny)",
    "#da6783"
  ],
  [
    "3350",
    "Przygaszony róż (odcień najciemniejszy)",
    "#bc4365"
  ],
  [
    "150",
    "Przygaszony róż (odcień najciemniejszy)",
    "#ab0249"
  ],
  [
    "3689",
    "Różowofioletowy (odcień jasny)",
    "#fbbfc2"
  ],
  [
    "3688",
    "Różowofioletowy (odcień średni)",
    "#e7a9ac"
  ],
  [
    "3687",
    "Różowofioletowy",
    "#c96b70"
  ],
  [
    "3803",
    "Różowofioletowy (odcień ciemny)",
    "#ab3357"
  ],
  [
    "3685",
    "Różowofioletowy (odcień bardzo ciemny)",
    "#881531"
  ],
  [
    "605",
    "Żurawinowy (odcień bardzo jasny)",
    "#ffc0cd"
  ],
  [
    "604",
    "Żurawinowy (odcień jasny)",
    "#ffb0be"
  ],
  [
    "603",
    "Żurawinowy",
    "#ffa4be"
  ],
  [
    "602",
    "Żurawinowy (odcień średni)",
    "#e24874"
  ],
  [
    "601",
    "Żurawinowy (odcień ciemny)",
    "#d1286a"
  ],
  [
    "600",
    "Żurawinowy (odcień bardzo ciemny)",
    "#cd2f63"
  ],
  [
    "3806",
    "Cyklamenowy róż (odcień jasny)",
    "#ff8cae"
  ],
  [
    "3805",
    "Cyklamenowy róż",
    "#f3478b"
  ],
  [
    "3804",
    "Cyklamenowy róż (odcień ciemny)",
    "#e02876"
  ],
  [
    "3609",
    "Śliwkowy (odcień najjaśniejszy)",
    "#f4aed5"
  ],
  [
    "3608",
    "Śliwkowy (odcień bardzo jasny)",
    "#ea9cc4"
  ],
  [
    "3607",
    "Śliwkowy (odcień jasny)",
    "#c54989"
  ],
  [
    "718",
    "Śliwkowy",
    "#9c2462"
  ],
  [
    "917",
    "Śliwkowy (odcień średni)",
    "#9b1359"
  ],
  [
    "915",
    "Śliwkowy (odcień ciemny)",
    "#820043"
  ],
  [
    "225",
    "Muszelkowy róż (odcień najjaśniejszy)",
    "#ffdfd5"
  ],
  [
    "224",
    "Muszelkowy róż (odcień bardzo jasny)",
    "#ebb7af"
  ],
  [
    "152",
    "Muszelkowy róż (odcień średnio jasny)",
    "#e2a099"
  ],
  [
    "223",
    "Muszelkowy róż (odcień jasny)",
    "#cc847c"
  ],
  [
    "3722",
    "Muszelkowy róż (odcień średni)",
    "#bc6c64"
  ],
  [
    "3721",
    "Muszelkowy róż (odcień ciemny)",
    "#a14b51"
  ],
  [
    "221",
    "Muszelkowy róż (odcień bardzo ciemny)",
    "#883e43"
  ],
  [
    "778",
    "Zgaszony różowofioletowy (odcień bardzo jasny)",
    "#dfb3bb"
  ],
  [
    "3727",
    "Zgaszony różowofioletowy (odcień jasny)",
    "#dba9b2"
  ],
  [
    "316",
    "Zgaszony różowofioletowy (odcień średni)",
    "#b7737f"
  ],
  [
    "3726",
    "Zgaszony różowofioletowy (odcień ciemny)",
    "#9b5b66"
  ],
  [
    "315",
    "Zgaszony różowofioletowy (odcień średnio ciemny)",
    "#814952"
  ],
  [
    "3802",
    "Zgaszony różowofioletowy (odcień bardzo ciemny)",
    "#714149"
  ],
  [
    "902",
    "Granatowa czerwień (odcień bardzo ciemny)",
    "#822637"
  ],
  [
    "3743",
    "Zgaszony fiolet (odcień bardzo jasny)",
    "#d7cbd3"
  ],
  [
    "3042",
    "Zgaszony fiolet (odcień jasny)",
    "#b79da7"
  ],
  [
    "3041",
    "Zgaszony fiolet (odcień średni)",
    "#956f7c"
  ],
  [
    "3740",
    "Zgaszony fiolet (odcień ciemny)",
    "#785762"
  ],
  [
    "3836",
    "Winogronowy (odcień jasny)",
    "#ba91aa"
  ],
  [
    "3835",
    "Winogronowy (odcień średni)",
    "#946083"
  ],
  [
    "3834",
    "Winogronowy (odcień ciemny)",
    "#72375d"
  ],
  [
    "154",
    "Winogronowy (odcień bardzo ciemny)",
    "#572433"
  ],
  [
    "211",
    "Lawendowy (odcień jasny)",
    "#e3cbe3"
  ],
  [
    "210",
    "Lawendowy (odcień średni)",
    "#c39fc3"
  ],
  [
    "209",
    "Lawendowy (odcień ciemny)",
    "#a37ba7"
  ],
  [
    "208",
    "Lawendowy (odcień bardzo ciemny)",
    "#835b8b"
  ],
  [
    "3837",
    "Lawendowy (odcień najciemniejszy)",
    "#6c3a6e"
  ],
  [
    "327",
    "Fioletowy (odcień ciemny)",
    "#633666"
  ],
  [
    "153",
    "Fioletowy (odcień bardzo jasny)",
    "#e6ccd9"
  ],
  [
    "554",
    "Fioletowy (odcień jasny)",
    "#dbb3cb"
  ],
  [
    "553",
    "Fioletowy",
    "#a3638b"
  ],
  [
    "552",
    "Fioletowy (odcień średni)",
    "#803a6b"
  ],
  [
    "550",
    "Fioletowy (odcień bardzo ciemny)",
    "#5c184e"
  ],
  [
    "3747",
    "Niebieskofioletowy (odcień bardzo jasny)",
    "#d3d7ed"
  ],
  [
    "341",
    "Niebieskofioletowy (odcień jasny)",
    "#b7bfdd"
  ],
  [
    "156",
    "Niebieskofioletowy (odcień średnio jasny)",
    "#a3aed1"
  ],
  [
    "340",
    "Niebieskofioletowy (odcień średni)",
    "#ada7c7"
  ],
  [
    "155",
    "Niebieskofioletowy (odcień średnio ciemny)",
    "#9891b6"
  ],
  [
    "3746",
    "Niebieskofioletowy (odcień ciemny)",
    "#776b98"
  ],
  [
    "333",
    "Niebieskofioletowy (odcień bardzo ciemny)",
    "#5c5478"
  ],
  [
    "157",
    "Chabrowy (odcień bardzo jasny)",
    "#bbc3d9"
  ],
  [
    "794",
    "Chabrowy (odcień jasny)",
    "#8f9cc1"
  ],
  [
    "793",
    "Chabrowy (odcień średni)",
    "#707da2"
  ],
  [
    "3807",
    "Chabrowy",
    "#60678c"
  ],
  [
    "792",
    "Chabrowy (odcień ciemny)",
    "#555b7b"
  ],
  [
    "158",
    "Chabrowy (odcień ciemny pośredni)",
    "#4c526e"
  ],
  [
    "791",
    "Chabrowy (odcień bardzo ciemny)",
    "#464563"
  ],
  [
    "3840",
    "Lawendowy błękit (odcień jasny)",
    "#b0c0da"
  ],
  [
    "3839",
    "Lawendowy błękit (odcień średni)",
    "#7b8eab"
  ],
  [
    "3838",
    "Lawendowy błękit (odcień ciemny)",
    "#5c7294"
  ],
  [
    "800",
    "Błękit delfcki (odcień blady)",
    "#c0ccde"
  ],
  [
    "809",
    "Błękit delfcki",
    "#94a8c6"
  ],
  [
    "799",
    "Błękit delfcki (odcień średni)",
    "#748eb6"
  ],
  [
    "798",
    "Błękit delfcki (odcień ciemny)",
    "#466a8e"
  ],
  [
    "797",
    "Królewski błękit",
    "#13477d"
  ],
  [
    "796",
    "Królewski błękit (odcień ciemny)",
    "#11416d"
  ],
  [
    "820",
    "Królewski błękit (odcień bardzo ciemny)",
    "#0e365c"
  ],
  [
    "162",
    "Niebieski (odcień najjaśniejszy)",
    "#dbecf5"
  ],
  [
    "827",
    "Niebieski (odcień bardzo jasny)",
    "#bddded"
  ],
  [
    "813",
    "Niebieski (odcień jasny)",
    "#a1c2d7"
  ],
  [
    "826",
    "Niebieski (odcień średni)",
    "#6b9ebf"
  ],
  [
    "825",
    "Niebieski (odcień ciemny)",
    "#4781a5"
  ],
  [
    "824",
    "Niebieski (odcień bardzo ciemny)",
    "#396987"
  ],
  [
    "996",
    "Elektryczny błękit (odcień średni)",
    "#30c2ec"
  ],
  [
    "3843",
    "Elektryczny błękit",
    "#14aad0"
  ],
  [
    "995",
    "Elektryczny błękit (odcień ciemny)",
    "#2696b6"
  ],
  [
    "3846",
    "Jaskrawy turkus (odcień jasny)",
    "#06e3e6"
  ],
  [
    "3845",
    "Jaskrawy turkus (odcień średni)",
    "#04c4ca"
  ],
  [
    "3844",
    "Jaskrawy turkus (odcień ciemny)",
    "#12aeba"
  ],
  [
    "159",
    "Szaroniebieski (odcień jasny)",
    "#c7cad7"
  ],
  [
    "160",
    "Szaroniebieski (odcień średni)",
    "#999fb7"
  ],
  [
    "161",
    "Szaroniebieski",
    "#7880a4"
  ],
  [
    "3756",
    "Pastelowy błękit (odcień najjaśniejszy)",
    "#eefcfc"
  ],
  [
    "775",
    "Pastelowy błękit (odcień bardzo jasny)",
    "#d9ebf1"
  ],
  [
    "3841",
    "Pastelowy błękit (odcień blady)",
    "#cddfed"
  ],
  [
    "3325",
    "Pastelowy błękit (odcień jasny)",
    "#b8d2e6"
  ],
  [
    "3755",
    "Pastelowy błękit",
    "#93b4ce"
  ],
  [
    "334",
    "Pastelowy błękit (odcień średni)",
    "#739fc1"
  ],
  [
    "322",
    "Pastelowy błękit (odcień ciemny)",
    "#5a8fb8"
  ],
  [
    "312",
    "Pastelowy błękit (odcień bardzo ciemny)",
    "#35668b"
  ],
  [
    "803",
    "Pastelowy błękit (odcień najciemniejszy)",
    "#2c597c"
  ],
  [
    "336",
    "Granatowy",
    "#253b73"
  ],
  [
    "823",
    "Granatowy (odcień ciemny)",
    "#213063"
  ],
  [
    "939",
    "Granatowy (odcień bardzo ciemny)",
    "#1b2853"
  ],
  [
    "3753",
    "Zgaszony błękit (odcień najjaśniejszy)",
    "#dbe2e9"
  ],
  [
    "3752",
    "Zgaszony błękit (odcień bardzo jasny)",
    "#c7d1db"
  ],
  [
    "932",
    "Zgaszony błękit (odcień jasny)",
    "#a2b5c6"
  ],
  [
    "931",
    "Zgaszony błękit (odcień średni)",
    "#6a859e"
  ],
  [
    "930",
    "Zgaszony błękit (odcień ciemny)",
    "#455c71"
  ],
  [
    "3750",
    "Zgaszony błękit (odcień bardzo ciemny)",
    "#384c5e"
  ],
  [
    "828",
    "Błękit nieba (odcień bardzo jasny)",
    "#c5e8ed"
  ],
  [
    "3761",
    "Błękit nieba (odcień jasny)",
    "#acd8e2"
  ],
  [
    "519",
    "Błękit nieba",
    "#7eb1c8"
  ],
  [
    "518",
    "Błękit porcelanowy (odcień jasny)",
    "#4f93a7"
  ],
  [
    "3760",
    "Błękit porcelanowy (odcień średni)",
    "#3e85a2"
  ],
  [
    "517",
    "Błękit porcelanowy (odcień ciemny)",
    "#3b768f"
  ],
  [
    "3842",
    "Błękit porcelanowy (odcień bardzo ciemny)",
    "#32667c"
  ],
  [
    "311",
    "Błękit porcelanowy (odcień najciemniejszy)",
    "#1c5066"
  ],
  [
    "747",
    "Pawi błękit (odcień bardzo jasny)",
    "#e5fcfd"
  ],
  [
    "3766",
    "Pawi błękit (odcień jasny)",
    "#99cfd9"
  ],
  [
    "807",
    "Pawi błękit",
    "#64abba"
  ],
  [
    "806",
    "Pawi błękit (odcień ciemny)",
    "#3d95a5"
  ],
  [
    "3765",
    "Pawi błękit (odcień bardzo ciemny)",
    "#347f8c"
  ],
  [
    "3811",
    "Turkusowy (odcień bardzo jasny)",
    "#bce3e6"
  ],
  [
    "598",
    "Turkusowy (odcień jasny)",
    "#90c3cc"
  ],
  [
    "597",
    "Turkusowy",
    "#5ba3b3"
  ],
  [
    "3810",
    "Turkusowy (odcień ciemny)",
    "#488e9a"
  ],
  [
    "3809",
    "Turkusowy (odcień bardzo ciemny)",
    "#3f7c85"
  ],
  [
    "3808",
    "Turkusowy (odcień najciemniejszy)",
    "#366970"
  ],
  [
    "928",
    "Szarozielony (odcień bardzo jasny)",
    "#dde3e3"
  ],
  [
    "927",
    "Szarozielony (odcień jasny)",
    "#bdcbcb"
  ],
  [
    "926",
    "Szarozielony (odcień średni)",
    "#98aeae"
  ],
  [
    "3768",
    "Szarozielony (odcień ciemny)",
    "#657f7f"
  ],
  [
    "924",
    "Szarozielony (odcień bardzo ciemny)",
    "#566a6a"
  ],
  [
    "3849",
    "Morska zieleń (odcień jasny)",
    "#52b3a4"
  ],
  [
    "3848",
    "Morska zieleń (odcień średni)",
    "#559392"
  ],
  [
    "3847",
    "Morska zieleń (odcień ciemny)",
    "#347d75"
  ],
  [
    "964",
    "Zieleń morska (odcień jasny)",
    "#a9e2d8"
  ],
  [
    "959",
    "Zieleń morska (odcień średni)",
    "#59c7b4"
  ],
  [
    "958",
    "Zieleń morska (odcień ciemny)",
    "#3eb6a1"
  ],
  [
    "3812",
    "Zieleń morska (odcień bardzo ciemny)",
    "#2f8c84"
  ],
  [
    "3851",
    "Jaskrawa zieleń (odcień jasny)",
    "#49b3a1"
  ],
  [
    "943",
    "Jaskrawa zieleń (odcień średni)",
    "#3d9384"
  ],
  [
    "3850",
    "Jaskrawa zieleń (odcień ciemny)",
    "#378477"
  ],
  [
    "993",
    "Akwamarynowy (odcień bardzo jasny)",
    "#90c0b4"
  ],
  [
    "992",
    "Akwamarynowy (odcień jasny)",
    "#6fae9f"
  ],
  [
    "3814",
    "Akwamarynowy",
    "#508b7d"
  ],
  [
    "991",
    "Akwamarynowy (odcień ciemny)",
    "#477b6e"
  ],
  [
    "966",
    "Jadeitowy (odcień najjaśniejszy)",
    "#b9d7c0"
  ],
  [
    "564",
    "Jadeitowy (odcień bardzo jasny)",
    "#a7cdaf"
  ],
  [
    "563",
    "Jadeitowy (odcień jasny)",
    "#8fc098"
  ],
  [
    "562",
    "Jadeitowy (odcień średni)",
    "#53976a"
  ],
  [
    "505",
    "Jadeitowa zieleń",
    "#338362"
  ],
  [
    "3817",
    "Seledynowy (odcień jasny)",
    "#99c3aa"
  ],
  [
    "3816",
    "Seledynowy",
    "#65a57d"
  ],
  [
    "163",
    "Seledynowy (odcień średni)",
    "#4d8361"
  ],
  [
    "3815",
    "Seledynowy (odcień ciemny)",
    "#477759"
  ],
  [
    "561",
    "Seledynowy (odcień bardzo ciemny)",
    "#2c6a45"
  ],
  [
    "504",
    "Niebieskozielony (odcień bardzo jasny)",
    "#c4decc"
  ],
  [
    "3813",
    "Niebieskozielony (odcień jasny)",
    "#b2d4bd"
  ],
  [
    "503",
    "Niebieskozielony (odcień średni)",
    "#7bac94"
  ],
  [
    "502",
    "Niebieskozielony",
    "#5b9071"
  ],
  [
    "501",
    "Niebieskozielony (odcień ciemny)",
    "#396f52"
  ],
  [
    "500",
    "Niebieskozielony (odcień bardzo ciemny)",
    "#044d33"
  ],
  [
    "955",
    "Zieleń nilowa (odcień jasny)",
    "#a2d6ad"
  ],
  [
    "954",
    "Zieleń nilowa",
    "#88ba91"
  ],
  [
    "913",
    "Zieleń nilowa (odcień średni)",
    "#6dab77"
  ],
  [
    "912",
    "Szmaragdowy (odcień jasny)",
    "#1b9d6b"
  ],
  [
    "911",
    "Szmaragdowy (odcień średni)",
    "#189065"
  ],
  [
    "910",
    "Szmaragdowy (odcień ciemny)",
    "#187e56"
  ],
  [
    "909",
    "Szmaragdowy (odcień bardzo ciemny)",
    "#156f49"
  ],
  [
    "3818",
    "Szmaragdowy (odcień najciemniejszy)",
    "#115a3b"
  ],
  [
    "369",
    "Pistacjowy (odcień bardzo jasny)",
    "#d7edcc"
  ],
  [
    "368",
    "Pistacjowy (odcień jasny)",
    "#a6c298"
  ],
  [
    "320",
    "Pistacjowy (odcień średni)",
    "#69885a"
  ],
  [
    "367",
    "Pistacjowy (odcień ciemny)",
    "#617a52"
  ],
  [
    "319",
    "Pistacjowy (odcień bardzo ciemny)",
    "#205f2e"
  ],
  [
    "890",
    "Pistacjowy (odcień najciemniejszy)",
    "#174923"
  ],
  [
    "164",
    "Leśna zieleń (odcień jasny)",
    "#c8d8b8"
  ],
  [
    "989",
    "Leśna zieleń",
    "#8da675"
  ],
  [
    "988",
    "Leśna zieleń (odcień średni)",
    "#738b5b"
  ],
  [
    "987",
    "Leśna zieleń (odcień ciemny)",
    "#587141"
  ],
  [
    "986",
    "Leśna zieleń (odcień bardzo ciemny)",
    "#405230"
  ],
  [
    "772",
    "Żółtozielony (odcień bardzo jasny)",
    "#e4ecd4"
  ],
  [
    "3348",
    "Żółtozielony (odcień jasny)",
    "#ccd9b1"
  ],
  [
    "3347",
    "Żółtozielony (odcień średni)",
    "#71935c"
  ],
  [
    "3346",
    "Zieleń myśliwska",
    "#406a3a"
  ],
  [
    "3345",
    "Zieleń myśliwska (odcień ciemny)",
    "#1b5915"
  ],
  [
    "895",
    "Zieleń myśliwska (odcień bardzo ciemny)",
    "#1b5300"
  ],
  [
    "704",
    "Jaskrawa żółtozieleń",
    "#9ecf34"
  ],
  [
    "703",
    "Jasna żółtozieleń",
    "#7bb547"
  ],
  [
    "702",
    "Soczysta zieleń",
    "#47a72f"
  ],
  [
    "701",
    "Zielony (odcień jasny)",
    "#3f8f29"
  ],
  [
    "700",
    "Jaskrawa zieleń",
    "#07731b"
  ],
  [
    "699",
    "Zielony",
    "#056517"
  ],
  [
    "907",
    "Papuzia zieleń (odcień jasny)",
    "#c7e666"
  ],
  [
    "906",
    "Papuzia zieleń (odcień średni)",
    "#7fb335"
  ],
  [
    "905",
    "Papuzia zieleń (odcień ciemny)",
    "#628a28"
  ],
  [
    "904",
    "Papuzia zieleń (odcień bardzo ciemny)",
    "#557822"
  ],
  [
    "472",
    "Zieleń awokado (odcień najjaśniejszy)",
    "#d8e498"
  ],
  [
    "471",
    "Zieleń awokado (odcień bardzo jasny)",
    "#aebf79"
  ],
  [
    "470",
    "Zieleń awokado (odcień jasny)",
    "#94ab4f"
  ],
  [
    "469",
    "Zieleń awokado",
    "#72843c"
  ],
  [
    "937",
    "Zieleń awokado (odcień średni)",
    "#627133"
  ],
  [
    "936",
    "Zieleń awokado (odcień bardzo ciemny)",
    "#4c5826"
  ],
  [
    "935",
    "Zieleń awokado (odcień ciemny)",
    "#424d21"
  ],
  [
    "934",
    "Czarnawa zieleń awokado",
    "#313919"
  ],
  [
    "523",
    "Paprociowa zieleń (odcień jasny)",
    "#abb197"
  ],
  [
    "3053",
    "Zielonkawa szarość",
    "#9ca482"
  ],
  [
    "3052",
    "Zielonkawa szarość (odcień średni)",
    "#889268"
  ],
  [
    "3051",
    "Zielonkawa szarość (odcień ciemny)",
    "#5f6648"
  ],
  [
    "524",
    "Paprociowa zieleń (odcień bardzo jasny)",
    "#c4cdac"
  ],
  [
    "522",
    "Paprociowa zieleń",
    "#969e7e"
  ],
  [
    "520",
    "Paprociowa zieleń (odcień ciemny)",
    "#666d4f"
  ],
  [
    "3364",
    "Sosnowa zieleń",
    "#83975f"
  ],
  [
    "3363",
    "Sosnowa zieleń (odcień średni)",
    "#728256"
  ],
  [
    "3362",
    "Sosnowa zieleń (odcień ciemny)",
    "#5e6b47"
  ],
  [
    "165",
    "Zieleń mchu (odcień bardzo jasny)",
    "#eff4a4"
  ],
  [
    "3819",
    "Zieleń mchu (odcień jasny)",
    "#e0e868"
  ],
  [
    "166",
    "Zieleń mchu (odcień średnio jasny)",
    "#c0c840"
  ],
  [
    "581",
    "Zieleń mchu",
    "#a7ae38"
  ],
  [
    "580",
    "Zieleń mchu (odcień ciemny)",
    "#888d33"
  ],
  [
    "734",
    "Oliwkowy (odcień jasny)",
    "#c7c077"
  ],
  [
    "733",
    "Oliwkowy (odcień średni)",
    "#bcb34c"
  ],
  [
    "732",
    "Oliwkowy",
    "#948c36"
  ],
  [
    "731",
    "Oliwkowy (odcień ciemny)",
    "#938b37"
  ],
  [
    "730",
    "Oliwkowy (odcień bardzo ciemny)",
    "#827b30"
  ],
  [
    "3013",
    "Zieleń khaki (odcień jasny)",
    "#b9b982"
  ],
  [
    "3012",
    "Zieleń khaki (odcień średni)",
    "#a6a75d"
  ],
  [
    "3011",
    "Zieleń khaki (odcień ciemny)",
    "#898a58"
  ],
  [
    "372",
    "Musztardowy (odcień jasny)",
    "#ccb784"
  ],
  [
    "371",
    "Musztardowy",
    "#bfa671"
  ],
  [
    "370",
    "Musztardowy (odcień średni)",
    "#b89d64"
  ],
  [
    "834",
    "Złocista oliwka (odcień bardzo jasny)",
    "#dbbe7f"
  ],
  [
    "833",
    "Złocista oliwka (odcień jasny)",
    "#c8ab6c"
  ],
  [
    "832",
    "Złocista oliwka",
    "#bd9b51"
  ],
  [
    "831",
    "Złocista oliwka (odcień średni)",
    "#aa8f56"
  ],
  [
    "830",
    "Złocista oliwka (odcień ciemny)",
    "#8d784b"
  ],
  [
    "829",
    "Złocista oliwka (odcień bardzo ciemny)",
    "#7e6b42"
  ],
  [
    "613",
    "Zgaszony brąz (odcień bardzo jasny)",
    "#dcc4aa"
  ],
  [
    "612",
    "Zgaszony brąz (odcień jasny)",
    "#bc9a78"
  ],
  [
    "611",
    "Zgaszony brąz",
    "#967656"
  ],
  [
    "610",
    "Zgaszony brąz (odcień ciemny)",
    "#796047"
  ],
  [
    "3047",
    "Żółtawy beż (odcień jasny)",
    "#e7d6c1"
  ],
  [
    "3046",
    "Żółtawy beż (odcień średni)",
    "#d8bc9a"
  ],
  [
    "3045",
    "Żółtawy beż (odcień ciemny)",
    "#bc966a"
  ],
  [
    "167",
    "Żółtawy beż (odcień bardzo ciemny)",
    "#a77c49"
  ],
  [
    "746",
    "Złamana biel",
    "#fcfcee"
  ],
  [
    "677",
    "Stare złoto (odcień bardzo jasny)",
    "#f5eccb"
  ],
  [
    "422",
    "Orzechowy brąz (odcień jasny)",
    "#c69f7b"
  ],
  [
    "3828",
    "Orzechowy brąz",
    "#b78b61"
  ],
  [
    "420",
    "Orzechowy brąz (odcień ciemny)",
    "#a07042"
  ],
  [
    "869",
    "Orzechowy brąz (odcień bardzo ciemny)",
    "#835e39"
  ],
  [
    "728",
    "Topazowy",
    "#e4b468"
  ],
  [
    "783",
    "Topazowy (odcień średni)",
    "#ce9124"
  ],
  [
    "782",
    "Topazowy (odcień ciemny)",
    "#ae7720"
  ],
  [
    "781",
    "Topazowy (odcień bardzo ciemny)",
    "#a26d20"
  ],
  [
    "780",
    "Topazowy (odcień najciemniejszy)",
    "#94631a"
  ],
  [
    "676",
    "Stare złoto (odcień jasny)",
    "#e5ce97"
  ],
  [
    "729",
    "Stare złoto (odcień średni)",
    "#d0a53e"
  ],
  [
    "680",
    "Stare złoto (odcień ciemny)",
    "#bc8d0e"
  ],
  [
    "3829",
    "Stare złoto (odcień bardzo ciemny)",
    "#a98204"
  ],
  [
    "3822",
    "Słomkowy (odcień jasny)",
    "#f6dc98"
  ],
  [
    "3821",
    "Słomkowy",
    "#f3ce75"
  ],
  [
    "3820",
    "Słomkowy (odcień ciemny)",
    "#dfb65f"
  ],
  [
    "3852",
    "Słomkowy (odcień bardzo ciemny)",
    "#cd9d37"
  ],
  [
    "445",
    "Cytrynowy (odcień jasny)",
    "#fffb8b"
  ],
  [
    "307",
    "Cytrynowy",
    "#fded54"
  ],
  [
    "973",
    "Jaskrawy kanarkowy",
    "#ffe300"
  ],
  [
    "444",
    "Cytrynowy (odcień ciemny)",
    "#ffd600"
  ],
  [
    "3078",
    "Złocista żółć (odcień bardzo jasny)",
    "#fdf9cd"
  ],
  [
    "727",
    "Topazowy (odcień bardzo jasny)",
    "#fff1af"
  ],
  [
    "726",
    "Topazowy (odcień jasny)",
    "#fdd755"
  ],
  [
    "725",
    "Topazowy (odcień średnio jasny)",
    "#ffc840"
  ],
  [
    "972",
    "Głęboki kanarkowy",
    "#ffb515"
  ],
  [
    "745",
    "Bladożółty (odcień jasny)",
    "#ffe9ad"
  ],
  [
    "744",
    "Żółty (odcień blady)",
    "#ffe793"
  ],
  [
    "743",
    "Żółty (odcień średni)",
    "#fed376"
  ],
  [
    "742",
    "Mandarynkowy (odcień jasny)",
    "#ffbf57"
  ],
  [
    "741",
    "Mandarynkowy (odcień średni)",
    "#ffa32b"
  ],
  [
    "740",
    "Mandarynkowy",
    "#ff8b00"
  ],
  [
    "970",
    "Dyniowy (odcień jasny)",
    "#f78b13"
  ],
  [
    "971",
    "Dyniowy",
    "#f67f00"
  ],
  [
    "947",
    "Płomienny pomarańcz",
    "#ff7b4d"
  ],
  [
    "946",
    "Płomienny pomarańcz (odcień średni)",
    "#eb6307"
  ],
  [
    "900",
    "Płomienny pomarańcz (odcień ciemny)",
    "#d15807"
  ],
  [
    "967",
    "Morelowy (odcień bardzo jasny)",
    "#ffded5"
  ],
  [
    "3824",
    "Morelowy (odcień jasny)",
    "#fecdc2"
  ],
  [
    "3341",
    "Morelowy",
    "#fcab98"
  ],
  [
    "3340",
    "Morelowy (odcień średni)",
    "#ff836f"
  ],
  [
    "608",
    "Jaskrawy płomienny pomarańcz",
    "#fd5d35"
  ],
  [
    "606",
    "Jaskrawy pomarańczowoczerwony",
    "#fa3203"
  ],
  [
    "951",
    "Płowy (odcień jasny)",
    "#ffe2cf"
  ],
  [
    "3856",
    "Mahoniowy (odcień najjaśniejszy)",
    "#ffd3b5"
  ],
  [
    "722",
    "Korzenny pomarańcz (odcień jasny)",
    "#f7976f"
  ],
  [
    "721",
    "Korzenny pomarańcz (odcień średni)",
    "#f27842"
  ],
  [
    "720",
    "Korzenny pomarańcz (odcień ciemny)",
    "#e55c1f"
  ],
  [
    "3825",
    "Dyniowy (odcień blady)",
    "#fdbd96"
  ],
  [
    "922",
    "Miedziany (odcień jasny)",
    "#e27323"
  ],
  [
    "921",
    "Miedziany",
    "#c66218"
  ],
  [
    "920",
    "Miedziany (odcień średni)",
    "#ac5414"
  ],
  [
    "919",
    "Czerwonawa miedź",
    "#a64510"
  ],
  [
    "918",
    "Czerwonawa miedź (odcień ciemny)",
    "#82340a"
  ],
  [
    "3770",
    "Płowy (odcień bardzo jasny)",
    "#ffeee3"
  ],
  [
    "945",
    "Płowy",
    "#fbd5bb"
  ],
  [
    "402",
    "Mahoniowy (odcień bardzo jasny)",
    "#f7a777"
  ],
  [
    "3776",
    "Mahoniowy (odcień jasny)",
    "#cf7939"
  ],
  [
    "301",
    "Mahoniowy (odcień średni)",
    "#b35f2b"
  ],
  [
    "400",
    "Mahoniowy (odcień ciemny)",
    "#8f430f"
  ],
  [
    "300",
    "Mahoniowy (odcień bardzo ciemny)",
    "#6f2f00"
  ],
  [
    "3823",
    "Żółty (odcień bardzo blady)",
    "#fffde3"
  ],
  [
    "3855",
    "Jesienne złoto (odcień jasny)",
    "#fad396"
  ],
  [
    "3854",
    "Jesienne złoto (odcień średni)",
    "#f2af68"
  ],
  [
    "3853",
    "Jesienne złoto (odcień ciemny)",
    "#f29746"
  ],
  [
    "3827",
    "Złocisty brąz (odcień blady)",
    "#f7bb77"
  ],
  [
    "977",
    "Złocisty brąz (odcień jasny)",
    "#dc9c56"
  ],
  [
    "976",
    "Złocisty brąz (odcień średni)",
    "#c28142"
  ],
  [
    "3826",
    "Złocisty brąz",
    "#ad7239"
  ],
  [
    "975",
    "Złocisty brąz (odcień ciemny)",
    "#914f12"
  ],
  [
    "948",
    "Brzoskwiniowy (odcień bardzo jasny)",
    "#fee7da"
  ],
  [
    "754",
    "Brzoskwiniowy (odcień jasny)",
    "#f7cbbf"
  ],
  [
    "3771",
    "Terakotowy (odcień najjaśniejszy)",
    "#f4bba9"
  ],
  [
    "758",
    "Terakotowy (odcień bardzo jasny)",
    "#eeaa9b"
  ],
  [
    "3778",
    "Terakotowy (odcień jasny)",
    "#d98978"
  ],
  [
    "356",
    "Terakotowy (odcień średni)",
    "#c56a5b"
  ],
  [
    "3830",
    "Terakotowy",
    "#b95544"
  ],
  [
    "355",
    "Terakotowy (odcień ciemny)",
    "#984436"
  ],
  [
    "3777",
    "Terakotowy (odcień bardzo ciemny)",
    "#863022"
  ],
  [
    "3779",
    "Palisandrowy (odcień najjaśniejszy)",
    "#f8cac8"
  ],
  [
    "3859",
    "Palisandrowy (odcień jasny)",
    "#ba8b7c"
  ],
  [
    "3858",
    "Palisandrowy (odcień średni)",
    "#964a3f"
  ],
  [
    "3857",
    "Palisandrowy (odcień ciemny)",
    "#68251a"
  ],
  [
    "3774",
    "Pustynny piasek (odcień bardzo jasny)",
    "#f3e1d7"
  ],
  [
    "950",
    "Pustynny piasek (odcień jasny)",
    "#eed3c4"
  ],
  [
    "3064",
    "Pustynny piasek",
    "#c48e70"
  ],
  [
    "407",
    "Pustynny piasek (odcień średni)",
    "#bb8161"
  ],
  [
    "3773",
    "Pustynny piasek (odcień ciemny)",
    "#b67552"
  ],
  [
    "3772",
    "Pustynny piasek (odcień bardzo ciemny)",
    "#a06c50"
  ],
  [
    "632",
    "Pustynny piasek (odcień najciemniejszy)",
    "#875539"
  ],
  [
    "453",
    "Muszelkowa szarość (odcień jasny)",
    "#d7cecb"
  ],
  [
    "452",
    "Muszelkowa szarość (odcień średni)",
    "#c0b3ae"
  ],
  [
    "451",
    "Muszelkowa szarość (odcień ciemny)",
    "#917b73"
  ],
  [
    "3861",
    "Kakaowy (odcień jasny)",
    "#a68881"
  ],
  [
    "3860",
    "Kakaowy",
    "#7d5d57"
  ],
  [
    "779",
    "Kakaowy (odcień ciemny)",
    "#624b45"
  ],
  [
    "712",
    "Kremowy",
    "#fffbef"
  ],
  [
    "739",
    "Jasnobrązowy (odcień najjaśniejszy)",
    "#f8e4c8"
  ],
  [
    "738",
    "Jasnobrązowy (odcień bardzo jasny)",
    "#eccc9e"
  ],
  [
    "437",
    "Jasnobrązowy (odcień jasny)",
    "#e4bb8e"
  ],
  [
    "436",
    "Jasnobrązowy",
    "#cb9051"
  ],
  [
    "435",
    "Brązowy (odcień bardzo jasny)",
    "#b87748"
  ],
  [
    "434",
    "Brązowy (odcień jasny)",
    "#985e33"
  ],
  [
    "433",
    "Brązowy (odcień średni)",
    "#7a451f"
  ],
  [
    "801",
    "Kawowy brąz (odcień ciemny)",
    "#653919"
  ],
  [
    "898",
    "Kawowy brąz (odcień bardzo ciemny)",
    "#492a13"
  ],
  [
    "938",
    "Kawowy brąz (odcień najciemniejszy)",
    "#361f0e"
  ],
  [
    "3371",
    "Czarnobrązowy",
    "#1e1108"
  ],
  [
    "543",
    "Beżowobrązowy (odcień najjaśniejszy)",
    "#f2e3ce"
  ],
  [
    "3864",
    "Beż mokka (odcień jasny)",
    "#cbb69c"
  ],
  [
    "3863",
    "Beż mokka (odcień średni)",
    "#a4835c"
  ],
  [
    "3862",
    "Beż mokka (odcień ciemny)",
    "#8a6e4e"
  ],
  [
    "3031",
    "Brąz mokka (odcień bardzo ciemny)",
    "#4b3c2a"
  ],
  [
    "B5200",
    "Śnieżna biel",
    "#ffffff"
  ],
  [
    "White",
    "Biały",
    "#fcfbf8"
  ],
  [
    "3865",
    "Zimowa biel",
    "#f9f7f1"
  ],
  [
    "ECRU",
    "Ecru",
    "#f0eada"
  ],
  [
    "822",
    "Beżowoszary (odcień jasny)",
    "#e7e2d3"
  ],
  [
    "644",
    "Beżowoszary (odcień średni)",
    "#ddd8cb"
  ],
  [
    "642",
    "Beżowoszary (odcień ciemny)",
    "#a49878"
  ],
  [
    "640",
    "Beżowoszary (odcień bardzo ciemny)",
    "#857b61"
  ],
  [
    "3787",
    "Brązowoszary (odcień ciemny)",
    "#625d50"
  ],
  [
    "3021",
    "Brązowoszary (odcień bardzo ciemny)",
    "#4f4b41"
  ],
  [
    "3024",
    "Brązowoszary (odcień bardzo jasny)",
    "#ebeae7"
  ],
  [
    "3023",
    "Brązowoszary (odcień jasny)",
    "#b1aa97"
  ],
  [
    "3022",
    "Brązowoszary (odcień średni)",
    "#8e9078"
  ],
  [
    "535",
    "Popielaty (odcień bardzo jasny)",
    "#636458"
  ],
  [
    "3033",
    "Brąz mokka (odcień bardzo jasny)",
    "#e3d8cc"
  ],
  [
    "3782",
    "Brąz mokka (odcień jasny)",
    "#d2bca6"
  ],
  [
    "3032",
    "Brąz mokka (odcień średni)",
    "#b39f8b"
  ],
  [
    "3790",
    "Beżowoszary (odcień najciemniejszy)",
    "#7f6a55"
  ],
  [
    "3781",
    "Brąz mokka (odcień ciemny)",
    "#6b5743"
  ],
  [
    "3866",
    "Brąz mokka (odcień najjaśniejszy)",
    "#faf6f0"
  ],
  [
    "842",
    "Beżowobrązowy (odcień bardzo jasny)",
    "#d1baa1"
  ],
  [
    "841",
    "Beżowobrązowy (odcień jasny)",
    "#b69b7e"
  ],
  [
    "840",
    "Beżowobrązowy (odcień średni)",
    "#9a7c5c"
  ],
  [
    "839",
    "Beżowobrązowy (odcień ciemny)",
    "#675541"
  ],
  [
    "838",
    "Beżowobrązowy (odcień bardzo ciemny)",
    "#594937"
  ],
  [
    "3072",
    "Ciepła szarość (odcień bardzo jasny)",
    "#e6e8e8"
  ],
  [
    "648",
    "Ciepła szarość (odcień jasny)",
    "#bcb4ac"
  ],
  [
    "647",
    "Ciepła szarość (odcień średni)",
    "#b0a69c"
  ],
  [
    "646",
    "Ciepła szarość (odcień ciemny)",
    "#877d73"
  ],
  [
    "645",
    "Ciepła szarość (odcień bardzo ciemny)",
    "#6e655c"
  ],
  [
    "844",
    "Ciepła szarość (odcień najciemniejszy)",
    "#484848"
  ],
  [
    "762",
    "Perłowa szarość (odcień bardzo jasny)",
    "#ececec"
  ],
  [
    "415",
    "Perłowa szarość",
    "#d3d3d6"
  ],
  [
    "318",
    "Stalowa szarość (odcień jasny)",
    "#ababab"
  ],
  [
    "414",
    "Stalowa szarość (odcień ciemny)",
    "#8c8c8c"
  ],
  [
    "168",
    "Cynowy (odcień bardzo jasny)",
    "#d1d1d1"
  ],
  [
    "169",
    "Cynowy (odcień jasny)",
    "#848484"
  ],
  [
    "317",
    "Cynowa szarość",
    "#6c6c6c"
  ],
  [
    "413",
    "Cynowa szarość (odcień ciemny)",
    "#565656"
  ],
  [
    "3799",
    "Cynowa szarość (odcień bardzo ciemny)",
    "#424242"
  ],
  [
    "310",
    "Czarny",
    "#000000"
  ]
];

if (typeof module === "object") module.exports = DMC;
