// ============================================
// FILE: lib/cities.ts - City Data for SEO Routes
// ============================================

export interface CityData {
  name: string;
  slug: string;
  region: string;
  latitude: number;
  longitude: number;
  postalCode: string;
  state: string;
  popularRoutes?: string[];
  district?: string;
  nearbyAirport?: string;
  popularHighway?: string;
}

export const CITIES: CityData[] = [
  // ============================================
  // BIHAR - Complete District Headquarters
  // ============================================
  {
    name: "Patna",
    slug: "patna",
    region: "Bihar",
    state: "BR",
    latitude: 25.5941,
    longitude: 85.1376,
    postalCode: "800001",
    district: "Patna",
    nearbyAirport: "JAY PRAKASH NARAYAN (PAT)",
    popularRoutes: ["gaya", "muzaffarpur", "bhagalpur", "darbhanga", "chhapra", "nalanda", "vaishali", "buxar", "sasaram", "lucknow", "kanpur", "allahabad", "varanasi", "ranchi", "jamshedpur", "dhanbad", "bokaro"]
  },
  {
    name: "Gaya",
    slug: "gaya",
    region: "Bihar",
    state: "BR",
    latitude: 24.7955,
    longitude: 85.0002,
    postalCode: "823001",
    district: "Gaya",
    nearbyAirport: "GAYA INTL (GAY)",
    popularHighway: "NH-83",
    popularRoutes: ["patna", "bodh-gaya", "jehanabad", "aurangabad", "arwal", "varanasi", "ranchi", "dhanbad"]
  },
  {
    name: "Bodh Gaya",
    slug: "bodh-gaya",
    region: "Bihar",
    state: "BR",
    latitude: 24.6961,
    longitude: 84.9912,
    postalCode: "824231",
    district: "Gaya",
    nearbyAirport: "GAYA INTL (GAY)",
    popularHighway: "NH-83",
    popularRoutes: ["patna", "gaya", "rajgir", "nalanda"]
  },
  {
    name: "Muzaffarpur",
    slug: "muzaffarpur",
    region: "Bihar",
    state: "BR",
    latitude: 26.1225,
    longitude: 85.3906,
    postalCode: "842001",
    district: "Muzaffarpur",
    popularHighway: "NH-28",
    popularRoutes: ["patna", "darbhanga", "samastipur", "sitamarhi", "motihari", "chakia", "hajipur", "vaishali"]
  },
  {
    name: "Darbhanga",
    slug: "darbhanga",
    region: "Bihar",
    state: "BR",
    latitude: 26.1520,
    longitude: 85.8977,
    postalCode: "846004",
    district: "Darbhanga",
    nearbyAirport: "DARBHANGA (DBR)",
    popularHighway: "NH-57",
    popularRoutes: ["patna", "muzaffarpur", "samastipur", "madhubani", "sitamarhi", "jhanjharpur"]
  },
  {
    name: "Bhagalpur",
    slug: "bhagalpur",
    region: "Bihar",
    state: "BR",
    latitude: 25.2374,
    longitude: 86.9842,
    postalCode: "812001",
    district: "Bhagalpur",
    popularHighway: "NH-80",
    popularRoutes: ["patna", "munger", "banka", "katihar", "purnia", "godda", "sahibganj"]
  },
  {
    name: "Arrah",
    slug: "arrah",
    region: "Bihar",
    state: "BR",
    latitude: 25.5555,
    longitude: 84.6667,
    postalCode: "802301",
    district: "Bhojpur",
    popularHighway: "NH-30",
    popularRoutes: ["patna", "buxar", "sasaram", "bhabhua", "rohtas", "kaimur"]
  },
  {
    name: "Begusarai",
    slug: "begusarai",
    region: "Bihar",
    state: "BR",
    latitude: 25.4167,
    longitude: 86.1333,
    postalCode: "851101",
    district: "Begusarai",
    popularHighway: "NH-31",
    popularRoutes: ["patna", "munger", "khagaria", "samastipur", "lakhisarai", "sheikhpura"]
  },
  {
    name: "Motihari",
    slug: "motihari",
    region: "Bihar",
    state: "BR",
    latitude: 26.6469,
    longitude: 84.9184,
    postalCode: "845401",
    district: "East Champaran",
    popularHighway: "NH-28E",
    popularRoutes: ["muzaffarpur", "sitamarhi", "chakia", "bagaha", "bettiah"]
  },
  {
    name: "Bettiah",
    slug: "bettiah",
    region: "Bihar",
    state: "BR",
    latitude: 26.8024,
    longitude: 84.5042,
    postalCode: "845438",
    district: "West Champaran",
    popularHighway: "NH-727",
    popularRoutes: ["motihari", "bagaha", "patna"]
  },
  {
    name: "Rajgir",
    slug: "rajgir",
    region: "Bihar",
    state: "BR",
    latitude: 25.0300,
    longitude: 85.4200,
    postalCode: "803116",
    district: "Nalanda",
    popularHighway: "NH-20",
    popularRoutes: ["patna", "nalanda", "bodh-gaya", "gaya"]
  },
  {
    name: "Nalanda (Biharsharif)",
    slug: "biharsharif",
    region: "Bihar",
    state: "BR",
    latitude: 25.1976,
    longitude: 85.5174,
    postalCode: "803101",
    district: "Nalanda",
    popularHighway: "NH-20",
    popularRoutes: ["patna", "rajgir", "hilsa", "nawada"]
  },
  {
    name: "Sasaram",
    slug: "sasaram",
    region: "Bihar",
    state: "BR",
    latitude: 24.9490,
    longitude: 84.0314,
    postalCode: "821115",
    district: "Rohtas",
    popularHighway: "NH-2",
    popularRoutes: ["patna", "buxar", "arrah", "varanasi"]
  },
  {
    name: "Sitamarhi",
    slug: "sitamarhi",
    region: "Bihar",
    state: "BR",
    latitude: 26.5936,
    longitude: 85.4909,
    postalCode: "843302",
    district: "Sitamarhi",
    popularHighway: "NH-77",
    popularRoutes: ["patna", "muzaffarpur", "darbhanga", "madhubani", "motihari", "bairgania"]
  },
  {
    name: "Siwan",
    slug: "siwan",
    region: "Bihar",
    state: "BR",
    latitude: 26.2208,
    longitude: 84.3565,
    postalCode: "841226",
    district: "Siwan",
    popularHighway: "NH-19",
    popularRoutes: ["chhapra", "gopalganj", "maharajganj", "mairwa"]
  },
  {
    name: "Buxar",
    slug: "buxar",
    region: "Bihar",
    state: "BR",
    latitude: 25.5647,
    longitude: 83.9777,
    postalCode: "802101",
    district: "Buxar",
    popularHighway: "NH-30",
    popularRoutes: ["arrah", "sasaram", "bhabhua", "dumraon", "rohtas"]
  },
  {
    name: "Hajipur",
    slug: "hajipur",
    region: "Bihar",
    state: "BR",
    latitude: 25.6858,
    longitude: 85.2145,
    postalCode: "844101",
    district: "Vaishali",
    popularHighway: "NH-19",
    popularRoutes: ["patna", "muzaffarpur", "samastipur", "vaishali", "chhapra"]
  },
  {
    name: "Vaishali",
    slug: "vaishali",
    region: "Bihar",
    state: "BR",
    latitude: 25.7388,
    longitude: 85.3417,
    postalCode: "844113",
    district: "Vaishali",
    popularHighway: "NH-19",
    popularRoutes: ["patna", "hajipur", "samastipur", "muzaffarpur"]
  },
  {
    name: "Purnia",
    slug: "purnia",
    region: "Bihar",
    state: "BR",
    latitude: 25.7771,
    longitude: 87.4753,
    postalCode: "854301",
    district: "Purnia",
    popularHighway: "NH-57",
    popularRoutes: ["katihar", "bhagalpur", "araria", "kishanganj", "supaul", "madhepura", "saharsa"]
  },
  {
    name: "Katihar",
    slug: "katihar",
    region: "Bihar",
    state: "BR",
    latitude: 25.5392,
    longitude: 87.5704,
    postalCode: "854105",
    district: "Katihar",
    popularHighway: "NH-31",
    popularRoutes: ["purnia", "bhagalpur", "araria", "kishanganj", "supaul", "madhepura", "saharsa"]
  },
  {
    name: "Jehanabad",
    slug: "jehanabad",
    region: "Bihar",
    state: "BR",
    latitude: 25.2130,
    longitude: 84.9870,
    postalCode: "804408",
    district: "Jehanabad",
    popularHighway: "NH-83",
    popularRoutes: ["patna", "gaya", "arwal", "belaganj"]
  },
  {
    name: "Aurangabad",
    slug: "aurangabad-bihar",
    region: "Bihar",
    state: "BR",
    latitude: 24.7521,
    longitude: 84.3742,
    postalCode: "824101",
    district: "Aurangabad",
    popularHighway: "NH-2",
    popularRoutes: ["gaya", "daudnagar", "nabinagar", "obradih"]
  },
  {
    name: "Nawada",
    slug: "nawada",
    region: "Bihar",
    state: "BR",
    latitude: 24.8870,
    longitude: 85.5350,
    postalCode: "805110",
    district: "Nawada",
    popularHighway: "NH-20",
    popularRoutes: ["patna", "gaya", "biharsharif"]
  },
  {
    name: "Bhabua",
    slug: "bhabua",
    region: "Bihar",
    state: "BR",
    latitude: 25.0435,
    longitude: 83.6163,
    postalCode: "821101",
    district: "Kaimur",
    popularHighway: "NH-2",
    popularRoutes: ["sasaram", "buxar", "varanasi"]
  },
  {
    name: "Supaul",
    slug: "supaul",
    region: "Bihar",
    state: "BR",
    latitude: 26.1268,
    longitude: 86.6054,
    postalCode: "852131",
    district: "Supaul",
    popularHighway: "NH-57",
    popularRoutes: ["saharsa", "madhepura", "purnia", "katihar"]
  },
  {
    name: "Madhubani",
    slug: "madhubani",
    region: "Bihar",
    state: "BR",
    latitude: 26.3522,
    longitude: 86.0729,
    postalCode: "847211",
    district: "Madhubani",
    popularHighway: "NH-57",
    popularRoutes: ["darbhanga", "samastipur", "sitamarhi", "jhahjarpur", "benipatti"]
  },
  {
    name: "Kishanganj",
    slug: "kishanganj",
    region: "Bihar",
    state: "BR",
    latitude: 26.1026,
    longitude: 87.9558,
    postalCode: "855107",
    district: "Kishanganj",
    popularHighway: "NH-31",
    popularRoutes: ["araria", "purnia", "katihar", "bahadurganj"]
  },
  {
    name: "Araria",
    slug: "araria",
    region: "Bihar",
    state: "BR",
    latitude: 26.1333,
    longitude: 87.4667,
    postalCode: "854311",
    district: "Araria",
    popularHighway: "NH-57",
    popularRoutes: ["purnia", "katihar", "kishanganj", "forbesganj"]
  },
  {
    name: "Madhepura",
    slug: "madhepura",
    region: "Bihar",
    state: "BR",
    latitude: 25.9213,
    longitude: 86.7927,
    postalCode: "852113",
    district: "Madhepura",
    popularHighway: "NH-107",
    popularRoutes: ["saharsa", "supaul", "purnia", "katihar"]
  },
  {
    name: "Saharsa",
    slug: "saharsa",
    region: "Bihar",
    state: "BR",
    latitude: 25.8835,
    longitude: 86.5964,
    postalCode: "852201",
    district: "Saharsa",
    popularHighway: "NH-107",
    popularRoutes: ["purnia", "madhepura", "supaul", "katihar", "bhagalpur"]
  },
  {
    name: "Khagaria",
    slug: "khagaria",
    region: "Bihar",
    state: "BR",
    latitude: 25.5026,
    longitude: 86.4679,
    postalCode: "851204",
    district: "Khagaria",
    popularHighway: "NH-31",
    popularRoutes: ["begusarai", "munger", "bhagalpur", "mansi"]
  },
  {
    name: "Sheohar",
    slug: "sheohar",
    region: "Bihar",
    state: "BR",
    latitude: 26.5117,
    longitude: 85.2974,
    postalCode: "843329",
    district: "Sheohar",
    popularHighway: "NH-77",
    popularRoutes: ["sitamarhi", "muzaffarpur", "motihari"]
  },
  {
    name: "Lakhisarai",
    slug: "lakhisarai",
    region: "Bihar",
    state: "BR",
    latitude: 25.1679,
    longitude: 86.0971,
    postalCode: "811311",
    district: "Lakhisarai",
    popularHighway: "NH-80",
    popularRoutes: ["munger", "jamui", "sheikhpura", "barahiya"]
  },
  {
    name: "Sheikhpura",
    slug: "sheikhpura",
    region: "Bihar",
    state: "BR",
    latitude: 25.1411,
    longitude: 85.8628,
    postalCode: "811105",
    district: "Sheikhpura",
    popularHighway: "NH-20",
    popularRoutes: ["munger", "lakhisarai", "jamui", "barahiya"]
  },
  {
    name: "Jamui",
    slug: "jamui",
    region: "Bihar",
    state: "BR",
    latitude: 24.9196,
    longitude: 86.2249,
    postalCode: "811307",
    district: "Jamui",
    popularHighway: "NH-333",
    popularRoutes: ["munger", "lakhisarai", "sheikhpura", "jhajha"]
  },
  {
    name: "Banka",
    slug: "banka",
    region: "Bihar",
    state: "BR",
    latitude: 24.8809,
    longitude: 86.9224,
    postalCode: "813102",
    district: "Banka",
    popularHighway: "NH-333",
    popularRoutes: ["bhagalpur", "munger", "godda", "amarpur"]
  },

  // ============================================
  // UTTAR PRADESH - Complete District Headquarters
  // ============================================
  {
    name: "Lucknow",
    slug: "lucknow",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 26.8467,
    longitude: 80.9462,
    postalCode: "226001",
    popularRoutes: ["kanpur", "allahabad", "varanasi", "agra", "jhansi", "meerut", "gorakhpur", "bareilly", "moradabad", "aligarh", "faizabad", "patna", "muzaffarpur", "gaya"]
  },
  {
    name: "Kanpur",
    slug: "kanpur",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 26.4499,
    longitude: 80.3319,
    postalCode: "208001",
    popularRoutes: ["lucknow", "allahabad", "agra", "jhansi", "meerut", "unnao", "fatehpur", "kanpur-dehat", "auraiya"]
  },
  {
    name: "Varanasi",
    slug: "varanasi",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 25.3176,
    longitude: 82.9739,
    postalCode: "221001",
    popularRoutes: ["lucknow", "allahabad", "patna", "gaya", "mirzapur", "chandauli", "sonbhadra", "ghazipur"]
  },
  {
    name: "Allahabad",
    slug: "allahabad",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 25.4358,
    longitude: 81.8463,
    postalCode: "211001",
    popularRoutes: ["varanasi", "kanpur", "lucknow", "jhansi", "mirzapur", "fatehpur", "kaushambi", "pratapgarh"]
  },
  {
    name: "Agra",
    slug: "agra",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 27.1767,
    longitude: 78.0081,
    postalCode: "282001",
    popularRoutes: ["delhi", "jaipur", "kanpur", "lucknow", "mathura", "firozabad", "etah", "mainpuri"]
  },
  {
    name: "Meerut",
    slug: "meerut",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 28.9845,
    longitude: 77.7064,
    postalCode: "250001",
    popularRoutes: ["delhi", "ghaziabad", "moradabad", "muzaffarnagar", "baghpat", "bulandshahr", "hapud"]
  },
  {
    name: "Ghaziabad",
    slug: "ghaziabad",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 28.6692,
    longitude: 77.4538,
    postalCode: "201001",
    popularRoutes: ["delhi", "noida", "meerut", "bulandshahr", "hapur", "modinagar"]
  },
  {
    name: "Moradabad",
    slug: "moradabad",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 28.8389,
    longitude: 78.7733,
    postalCode: "244001",
    popularRoutes: ["delhi", "meerut", "rampur", "bijnor", "amroha", "sambhal"]
  },
  {
    name: "Aligarh",
    slug: "aligarh",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 27.8974,
    longitude: 78.0880,
    postalCode: "202001",
    popularRoutes: ["delhi", "agra", "bulandshahr", "hathras", "kasganj", "etah"]
  },
  {
    name: "Bareilly",
    slug: "bareilly",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 28.3670,
    longitude: 79.4304,
    postalCode: "243001",
    popularRoutes: ["lucknow", "moradabad", "rampur", "pilibhit", "shahjahanpur", "badaun"]
  },
  {
    name: "Gorakhpur",
    slug: "gorakhpur",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 26.7606,
    longitude: 83.3732,
    postalCode: "273001",
    popularRoutes: ["lucknow", "deoria", "mau", "kushinagar", "mahrajganj", "basti"]
  },
  {
    name: "Faizabad",
    slug: "faizabad",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 26.7755,
    longitude: 82.1503,
    postalCode: "224001",
    popularRoutes: ["lucknow", "ayodhya", "sultanpur", "pratapgarh", "barabanki"]
  },
  {
    name: "Jhansi",
    slug: "jhansi",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 25.4484,
    longitude: 78.5685,
    postalCode: "284001",
    popularRoutes: ["kanpur", "allahabad", "gwalior", "datia", "lalitpur", "jabalpur"]
  },
  {
    name: "Muzaffarnagar",
    slug: "muzaffarnagar",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 29.4727,
    longitude: 77.7085,
    postalCode: "251001",
    popularRoutes: ["meerut", "delhi", "saharanpur", "baghpat", "shamli"]
  },
  {
    name: "Saharanpur",
    slug: "saharanpur",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 29.9679,
    longitude: 77.5460,
    postalCode: "247001",
    popularRoutes: ["delhi", "muzaffarnagar", "dehradun", "yamunanagar", "hardwar"]
  },
  {
    name: "Bulandshahr",
    slug: "bulandshahr",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 28.4039,
    longitude: 77.8577,
    postalCode: "203001",
    popularRoutes: ["ghaziabad", "aligarh", "meerut", "hapud", "sikandrabad"]
  },
  {
    name: "Mathura",
    slug: "mathura",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 27.4924,
    longitude: 77.6737,
    postalCode: "281001",
    popularRoutes: ["agra", "delhi", "vrindavan", "gokul", "govardhan"]
  },
  {
    name: "Firozabad",
    slug: "firozabad",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 27.1592,
    longitude: 78.3958,
    postalCode: "283203",
    popularRoutes: ["agra", "etah", "mainpuri", "kasganj", "shikohabad"]
  },
  {
    name: "Rampur",
    slug: "rampur",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 28.7898,
    longitude: 79.0269,
    postalCode: "244901",
    popularRoutes: ["moradabad", "bareilly", "bilaspur", "milak", "suar"]
  },
  {
    name: "Shahjahanpur",
    slug: "shahjahanpur",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 27.8815,
    longitude: 79.9115,
    postalCode: "242001",
    popularRoutes: ["bareilly", "lucknow", "pilibhit", "lakhimpur-kheri", "hardoi"]
  },
  {
    name: "Etawah",
    slug: "etawah",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 26.7779,
    longitude: 79.0213,
    postalCode: "206001",
    popularRoutes: ["kanpur", "mainpuri", "auraia", "bidhuna", "jaswantnagar"]
  },
  {
    name: "Banda",
    slug: "banda",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 25.4776,
    longitude: 80.3349,
    postalCode: "210001",
    popularRoutes: ["kanpur", "allahabad", "hamirpur", "maharajganj", "chitrakoot"]
  },
  {
    name: "Mirzapur",
    slug: "mirzapur",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 25.1337,
    longitude: 82.5644,
    postalCode: "231001",
    popularRoutes: ["varanasi", "allahabad", "sonbhadra", "chandauli", "ghazipur"]
  },
  {
    name: "Hapur",
    slug: "hapur",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 28.7303,
    longitude: 77.7759,
    postalCode: "245101",
    popularRoutes: ["ghaziabad", "bulandshahr", "garh-mukteshwar", "siyana"]
  },
  {
    name: "Raebareli",
    slug: "raebareli",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 26.2345,
    longitude: 81.2453,
    postalCode: "229001",
    popularRoutes: ["lucknow", "faizabad", "pratapgarh", "barabanki", "unnao"]
  },
  {
    name: "Orai",
    slug: "orai",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 25.9909,
    longitude: 79.4538,
    postalCode: "285001",
    popularRoutes: ["jhansi", "kanpur", "jalaun", "kalpi", "konch"]
  },
  {
    name: "Etah",
    slug: "etah",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 27.5588,
    longitude: 78.6626,
    postalCode: "207001",
    popularRoutes: ["agra", "aligarh", "firozabad", "kasganj", "jalesar"]
  },
  {
    name: "Modinagar",
    slug: "modinagar",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 28.8316,
    longitude: 77.5770,
    postalCode: "201204",
    popularRoutes: ["ghaziabad", "meerut", "muradnagar", "sikhani"]
  },
  {
    name: "Unnao",
    slug: "unnao",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 26.5471,
    longitude: 80.4878,
    postalCode: "209801",
    popularRoutes: ["kanpur", "lucknow", "rae-bareli", "hasanganj", "purwa"]
  },
  {
    name: "Lakhimpur Kheri",
    slug: "lakhimpur-kheri",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 27.9491,
    longitude: 80.7826,
    postalCode: "262701",
    popularRoutes: ["shahjahanpur", "sitapur", "hardoi", "gola-gokarannath", "mailani"]
  },
  {
    name: "Sitapur",
    slug: "sitapur",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 27.5619,
    longitude: 80.6880,
    postalCode: "261001",
    popularRoutes: ["lucknow", "lakhimpur-kheri", "hardoi", "biswan", "laharpur"]
  },
  {
    name: "Hardoi",
    slug: "hardoi",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 27.3949,
    longitude: 80.1311,
    postalCode: "241001",
    popularRoutes: ["lucknow", "sitapur", "shahjahanpur", "sandila", "bilgram"]
  },
  {
    name: "Azamgarh",
    slug: "azamgarh",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 26.0689,
    longitude: 83.1837,
    postalCode: "276001",
    popularRoutes: ["gorakhpur", "mau", "ballia", "sultanpur", "ghosi"]
  },
  {
    name: "Basti",
    slug: "basti",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 26.7942,
    longitude: 82.7371,
    postalCode: "272001",
    popularRoutes: ["gorakhpur", "faizabad", "siddharthnagar", "sant-kabir-nagar"]
  },
  {
    name: "Sultanpur",
    slug: "sultanpur",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 26.2648,
    longitude: 82.0727,
    postalCode: "228001",
    popularRoutes: ["faizabad", "pratapgarh", "azamgarh", "amethi", "kadipur"]
  },
  {
    name: "Pratapgarh",
    slug: "pratapgarh",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 25.8970,
    longitude: 81.9453,
    postalCode: "230001",
    popularRoutes: ["allahabad", "rae-bareli", "sultanpur", "kaundhiyara"]
  },
  {
    name: "Deoria",
    slug: "deoria",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 26.5017,
    longitude: 83.7781,
    postalCode: "274001",
    popularRoutes: ["gorakhpur", "mau", "bhatpar-rani", "salempur", "lar"]
  },
  {
    name: "Mau",
    slug: "mau",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 25.9417,
    longitude: 83.5611,
    postalCode: "275101",
    popularRoutes: ["azamgarh", "deoria", "ballia", "ghazipur", "rasra"]
  },
  {
    name: "Ballia",
    slug: "ballia",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 25.7584,
    longitude: 84.1487,
    postalCode: "277001",
    popularRoutes: ["mau", "azamgarh", "ghazipur", "bairia", "rasra"]
  },
  {
    name: "Farrukhabad",
    slug: "farrukhabad",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 27.3913,
    longitude: 79.5792,
    postalCode: "209625",
    popularRoutes: ["kanpur", "etah", "mainpuri", "kaimganj", "shamsabad"]
  },
  {
    name: "Budaun",
    slug: "budaun",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 28.0381,
    longitude: 79.1267,
    postalCode: "243601",
    popularRoutes: ["bareilly", "shahjahanpur", "aonla", "gunnaur", "bisauli"]
  },
  {
    name: "Pilibhit",
    slug: "pilibhit",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 28.6312,
    longitude: 79.8044,
    postalCode: "262001",
    popularRoutes: ["bareilly", "shahjahanpur", "bisalpur", "barkhera"]
  },
  {
    name: "Shahabad",
    slug: "shahabad",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 27.6432,
    longitude: 79.9394,
    postalCode: "205135",
    popularRoutes: ["farrukhabad", "fatehgarh", "tiloi", "kishni"]
  },
  {
    name: "Bahraich",
    slug: "bahraich",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 27.5708,
    longitude: 81.5959,
    postalCode: "271801",
    popularRoutes: ["lucknow", "shravasti", "gonda", "balrampur", "nanpara"]
  },
  {
    name: "Shravasti",
    slug: "shravasti",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 27.5070,
    longitude: 81.9878,
    postalCode: "271845",
    popularRoutes: ["bahraich", "balrampur", "gonda", "bhinga"]
  },
  {
    name: "Shamli",
    slug: "shamli",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 29.4456,
    longitude: 77.3060,
    postalCode: "247776",
    popularRoutes: ["muzaffarnagar", "baghpat", "meerut", "delhi"]
  },
  {
    name: "Hardoi",
    slug: "hardoi",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 27.3949,
    longitude: 80.1311,
    postalCode: "241001",
    popularRoutes: ["lucknow", "sitapur", "shahjahanpur", "farrukhabad"]
  },
  {
    name: "Farrukhabad",
    slug: "farrukhabad",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 27.3913,
    longitude: 79.5792,
    postalCode: "209625",
    popularRoutes: ["kanpur", "etah", "mainpuri", "hardoi"]
  },
  {
    name: "Amroha",
    slug: "amroha",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 28.9100,
    longitude: 78.4700,
    postalCode: "244221",
    popularRoutes: ["moradabad", "meerut", "bijnor", "gaujraula"]
  },
  {
    name: "Balrampur",
    slug: "balrampur",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 27.4299,
    longitude: 82.1878,
    postalCode: "271201",
    popularRoutes: ["shravasti", "bahraich", "gonda", "tulsipur"]
  },
  {
    name: "Gonda",
    slug: "gonda",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 27.1325,
    longitude: 81.9690,
    postalCode: "271001",
    popularRoutes: ["bahraich", "balrampur", "shravasti", "balarampur", "tarabganj"]
  },
  {
    name: "Barabanki",
    slug: "barabanki",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 26.9409,
    longitude: 81.1928,
    postalCode: "225001",
    popularRoutes: ["lucknow", "rae-bareli", "faizabad", "safdarganj", "ramnagar"]
  },
  {
    name: "Kheri",
    slug: "kheri",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 27.9491,
    longitude: 80.7826,
    postalCode: "262701",
    popularRoutes: ["sitapur", "shahjahanpur", "hardoi", "gola-gokarannath", "mailani"]
  },
  {
    name: "Mainpuri",
    slug: "mainpuri",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 27.2284,
    longitude: 79.0248,
    postalCode: "205001",
    popularRoutes: ["agra", "etah", "firozabad", "farrukhabad", "bhongaon"]
  },
  {
    name: "Ghazipur",
    slug: "ghazipur",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 25.5840,
    longitude: 83.5770,
    postalCode: "233001",
    popularRoutes: ["varanasi", "ballia", "mau", "chandauli", "zamania"]
  },
  {
    name: "Jaunpur",
    slug: "jaunpur",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 25.7464,
    longitude: 82.6842,
    postalCode: "222001",
    popularRoutes: ["varanasi", "allahabad", "azamgarh", "sultanpur", "machhlishahr"]
  },
  {
    name: "Ambedkar Nagar",
    slug: "ambedkar-nagar",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 26.3955,
    longitude: 82.5317,
    postalCode: "224122",
    popularRoutes: ["faizabad", "sultanpur", "azamgarh", "akbarpur", "tanda"]
  },
  {
    name: "Siddharthnagar",
    slug: "siddharthnagar",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 27.2573,
    longitude: 83.0103,
    postalCode: "272207",
    popularRoutes: ["gorakhpur", "basti", "balrampur", "domariyaganj", "bansi"]
  },
  {
    name: "Sant Kabir Nagar",
    slug: "sant-kabir-nagar",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 26.7922,
    longitude: 83.0588,
    postalCode: "272175",
    popularRoutes: ["gorakhpur", "basti", "siddharthnagar", "mehdawal", "khala-gaon"]
  },
  {
    name: "Maharajganj",
    slug: "maharajganj",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 27.1446,
    longitude: 83.5622,
    postalCode: "273303",
    popularRoutes: ["gorakhpur", "deoria", "siddharthnagar", "anandnagar", "pharenda"]
  },
  {
    name: "Kushinagar",
    slug: "kushinagar",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 26.7393,
    longitude: 83.8889,
    postalCode: "274403",
    popularRoutes: ["gorakhpur", "deoria", "hata", "padrauna", "ramkola"]
  },
  {
    name: "Devaria",
    slug: "devaria",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 26.5017,
    longitude: 83.7781,
    postalCode: "274001",
    popularRoutes: ["gorakhpur", "mau", "bhatpar-rani", "salempur", "lar"]
  },
  {
    name: "Auraiya",
    slug: "auraiya",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 26.4627,
    longitude: 79.5098,
    postalCode: "206122",
    popularRoutes: ["kanpur", "etah", "etawah", "bidhuna", "dibiyapur"]
  },
  {
    name: "Baghpat",
    slug: "baghpat",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 28.9449,
    longitude: 77.2187,
    postalCode: "250609",
    popularRoutes: ["meerut", "ghaziabad", "muzaffarnagar", "baraut", "khekra"]
  },
  {
    name: "Bijnor",
    slug: "bijnor",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 29.3733,
    longitude: 78.1353,
    postalCode: "246701",
    popularRoutes: ["moradabad", "meerut", "najibabad", "chandpur", "dhampur"]
  },
  {
    name: "Chandauli",
    slug: "chandauli",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 25.2608,
    longitude: 83.2689,
    postalCode: "232104",
    popularRoutes: ["varanasi", "ghazipur", "mirzapur", "sakaldiha", "chakia"]
  },
  {
    name: "Fatehpur",
    slug: "fatehpur",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 25.9304,
    longitude: 80.8123,
    postalCode: "212601",
    popularRoutes: ["kanpur", "allahabad", "rae-bareli", "bindki", "khaga"]
  },
  {
    name: "Kaushambi",
    slug: "kaushambi",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 25.5342,
    longitude: 81.3773,
    postalCode: "212201",
    popularRoutes: ["allahabad", "fatehpur", "rae-bareli", "sirathu", "manjhanpur"]
  },
  {
    name: "Amethi",
    slug: "amethi",
    region: "Uttar Pradesh",
    state: "UP",
    latitude: 26.1537,
    longitude: 81.8114,
    postalCode: "227405",
    popularRoutes: ["sultanpur", "rae-bareli", "pratapgarh", "gauriganj", "tiloi"]
  },

  // ============================================
  // JHARKHAND - Complete District Headquarters
  // ============================================
  {
    name: "Ranchi",
    slug: "ranchi",
    region: "Jharkhand",
    state: "JH",
    latitude: 23.3441,
    longitude: 85.3096,
    postalCode: "834001",
    popularRoutes: ["jamshedpur", "dhanbad", "bokaro", "hazaribagh", "giridih", "koderma", "ramgarh", "lohardaga", "gumla", "khunti", "simdega", "latehar", "palamu", "chatra", "patna", "gaya", "varanasi", "lucknow", "kanpur"]
  },
  {
    name: "Jamshedpur",
    slug: "jamshedpur",
    region: "Jharkhand",
    state: "JH",
    latitude: 22.8046,
    longitude: 86.2029,
    postalCode: "831001",
    popularRoutes: ["ranchi", "bokaro", "kharagpur", "tatanagar", "chaibasa", "ghatsila", "chakradharpur", "noamundi", "patna", "kolkata", "howrah", "durgapur"]
  },
  {
    name: "Dhanbad",
    slug: "dhanbad",
    region: "Jharkhand",
    state: "JH",
    latitude: 23.7957,
    longitude: 86.4304,
    postalCode: "826001",
    popularRoutes: ["ranchi", "bokaro", "asansol", "giridih", "hazaribagh", "katras", "sindri", "jharia", "govindpur", "patna", "gaya", "varanasi", "lucknow"]
  },
  {
    name: "Bokaro",
    slug: "bokaro",
    region: "Jharkhand",
    state: "JH",
    latitude: 23.6693,
    longitude: 86.1511,
    postalCode: "827001",
    popularRoutes: ["ranchi", "dhanbad", "jamshedpur", "giridih", "hazaribagh", "phusro", "bermo", "gomoh", "patna", "gaya", "varanasi"]
  },
  {
    name: "Hazaribagh",
    slug: "hazaribagh",
    region: "Jharkhand",
    state: "JH",
    latitude: 23.9956,
    longitude: 85.3616,
    postalCode: "825301",
    popularRoutes: ["ranchi", "dhanbad", "bokaro", "giridih", "koderma", "ramgarh", "barkagaon", "katkamdag", "patna", "gaya"]
  },
  {
    name: "Giridih",
    slug: "giridih",
    region: "Jharkhand",
    state: "JH",
    latitude: 24.1852,
    longitude: 86.3077,
    postalCode: "815301",
    popularRoutes: ["dhanbad", "bokaro", "hazaribagh", "koderma", "jamtara", "dumka", "deoghar", "madhupur", "patna", "gaya"]
  },
  {
    name: "Ramgarh",
    slug: "ramgarh",
    region: "Jharkhand",
    state: "JH",
    latitude: 23.6300,
    longitude: 85.5200,
    postalCode: "829122",
    popularRoutes: ["ranchi", "hazaribagh", "bokaro", "dhanbad", "gumla", "bargarh", "mandu", "patratu"]
  },
  {
    name: "Palamu",
    slug: "palamu",
    region: "Jharkhand",
    state: "JH",
    latitude: 24.0667,
    longitude: 84.0667,
    postalCode: "822101",
    popularRoutes: ["ranchi", "latehar", "garhwa", "chhatarpur", "patna", "gaya", "varanasi"]
  },
  {
    name: "Latehar",
    slug: "latehar",
    region: "Jharkhand",
    state: "JH",
    latitude: 23.7500,
    longitude: 84.5167,
    postalCode: "829206",
    popularRoutes: ["ranchi", "palamu", "gumla", "loharda", "mahuadanr", "patna", "gaya"]
  },
  {
    name: "Chatra",
    slug: "chatra",
    region: "Jharkhand",
    state: "JH",
    latitude: 24.2167,
    longitude: 84.8667,
    postalCode: "825401",
    popularRoutes: ["ranchi", "hazaribagh", "koderma", "hazaribag", "patna", "gaya", "varanasi"]
  },
  {
    name: "Koderma",
    slug: "koderma",
    region: "Jharkhand",
    state: "JH",
    latitude: 24.4667,
    longitude: 85.6000,
    postalCode: "825409",
    popularRoutes: ["hazaribagh", "giridih", "chatra", "domchanch", "jainagar", "patna", "gaya"]
  },
  {
    name: "Gumla",
    slug: "gumla",
    region: "Jharkhand",
    state: "JH",
    latitude: 23.0425,
    longitude: 84.5429,
    postalCode: "835207",
    popularRoutes: ["ranchi", "latehar", "simdega", "raiboga", "ghaghra", "patna", "gaya"]
  },
  {
    name: "Pashchimi Singhbhum",
    slug: "pashchimi-singhbhum",
    region: "Jharkhand",
    state: "JH",
    latitude: 22.4833,
    longitude: 85.4000,
    postalCode: "833201",
    popularRoutes: ["jamshedpur", "chaibasa", "chakradharpur", "jagannathpur", "noamundi", "patna", "kolkata"]
  },
  {
    name: "Purbi Singhbhum",
    slug: "purbi-singhbhum",
    region: "Jharkhand",
    state: "JH",
    latitude: 22.8046,
    longitude: 86.2029,
    postalCode: "831001",
    popularRoutes: ["jamshedpur", "ghatsila", "musabani", "dhalbhumgarh", "patna", "kolkata", "howrah"]
  },
  {
    name: "Lohardaga",
    slug: "lohardaga",
    region: "Jharkhand",
    state: "JH",
    latitude: 23.4333,
    longitude: 84.6833,
    postalCode: "835302",
    popularRoutes: ["ranchi", "gumla", "latehar", "kisko", "bhandra", "patna"]
  },
  {
    name: "Simdega",
    slug: "simdega",
    region: "Jharkhand",
    state: "JH",
    latitude: 22.6167,
    longitude: 84.5167,
    postalCode: "835223",
    popularRoutes: ["ranchi", "gumla", "khunti", "kolebira", "thethaitangar", "patna"]
  },
  {
    name: "Khunti",
    slug: "khunti",
    region: "Jharkhand",
    state: "JH",
    latitude: 23.0833,
    longitude: 85.2833,
    postalCode: "835210",
    popularRoutes: ["ranchi", "simdega", "gumla", "karra", "torpa", "patna"]
  },
  {
    name: "Saraikela Kharsawan",
    slug: "saraikela-kharsawan",
    region: "Jharkhand",
    state: "JH",
    latitude: 22.7000,
    longitude: 85.9333,
    postalCode: "833219",
    popularRoutes: ["jamshedpur", "chaibasa", "chakradharpur", "adityapur", "patna", "kolkata"]
  },
  {
    name: "Deoghar",
    slug: "deoghar",
    region: "Jharkhand",
    state: "JH",
    latitude: 24.4833,
    longitude: 86.7000,
    postalCode: "814112",
    popularRoutes: ["dhanbad", "giridih", "godda", "madhupur", "sarath", "patna", "gaya"]
  },
  {
    name: "Godda",
    slug: "godda",
    region: "Jharkhand",
    state: "JH",
    latitude: 24.8333,
    longitude: 87.2167,
    postalCode: "814133",
    popularRoutes: ["deoghar", "sahibganj", "pakur", "maheshpur", "patna", "bhagalpur", "purnia"]
  },
  {
    name: "Sahibganj",
    slug: "sahibganj",
    region: "Jharkhand",
    state: "JH",
    latitude: 25.2500,
    longitude: 87.6500,
    postalCode: "816109",
    popularRoutes: ["godda", "pakur", "rajmahal", "taljhari", "patna", "bhagalpur", "purnia", "katihar"]
  },
  {
    name: "Pakur",
    slug: "pakur",
    region: "Jharkhand",
    state: "JH",
    latitude: 24.6333,
    longitude: 87.8500,
    postalCode: "816107",
    popularRoutes: ["sahibganj", "godda", "dumka", "maheshpur", "patna", "bhagalpur"]
  },
  {
    name: "Dumka",
    slug: "dumka",
    region: "Jharkhand",
    state: "JH",
    latitude: 24.2667,
    longitude: 87.2500,
    postalCode: "814101",
    popularRoutes: ["deoghar", "pakur", "jamtara", "madhupur", "patna", "bhagalpur"]
  },
  {
    name: "Jamtara",
    slug: "jamtara",
    region: "Jharkhand",
    state: "JH",
    latitude: 23.9667,
    longitude: 86.8000,
    postalCode: "815351",
    popularRoutes: ["dumka", "giridih", "dhanbad", "kundahit", "nala", "patna"]
  },
  {
    name: "Garhwa",
    slug: "garhwa",
    region: "Jharkhand",
    state: "JH",
    latitude: 24.1833,
    longitude: 83.8167,
    postalCode: "822114",
    popularRoutes: ["palamu", "latehar", "daltonganj", "bishrampur", "patna", "gaya", "varanasi"]
  },
  {
    name: "Chaibasa",
    slug: "chaibasa",
    region: "Jharkhand",
    state: "JH",
    latitude: 22.5500,
    longitude: 85.8000,
    postalCode: "833201",
    popularRoutes: ["jamshedpur", "ranchi", "ghatsila", "chakradharpur", "patna", "kolkata"]
  },
  {
    name: "Chakradharpur",
    slug: "chakradharpur",
    region: "Jharkhand",
    state: "JH",
    latitude: 22.6833,
    longitude: 85.6333,
    postalCode: "833102",
    popularRoutes: ["jamshedpur", "chaibasa", "ranchi", "sonua", "goilkera", "patna", "kolkata"]
  },
  {
    name: "Kodarma",
    slug: "kodarma",
    region: "Jharkhand",
    state: "JH",
    latitude: 24.4667,
    longitude: 85.6000,
    postalCode: "825409",
    popularRoutes: ["hazaribagh", "giridih", "chatra", "domchanch", "jainagar", "patna", "gaya"]
  },
  {
    name: "Madhupur",
    slug: "madhupur",
    region: "Jharkhand",
    state: "JH",
    latitude: 24.2833,
    longitude: 86.6333,
    postalCode: "815353",
    popularRoutes: ["deoghar", "dumka", "jamtara", "jasidih", "patna", "bhagalpur"]
  },

  // ============================================
  // WEST BENGAL - Major Cities
  // ============================================
  {
    name: "Kolkata",
    slug: "kolkata",
    region: "West Bengal",
    state: "WB",
    latitude: 22.5726,
    longitude: 88.3639,
    postalCode: "700001",
    popularRoutes: ["siliguri", "howrah", "durgapur", "asansol", "kharagpur", "bardhaman", "hugli", "ranaghat", "barasat", "barrackpore", "patna", "ranchi", "jamshedpur", "dhanbad", "bokaro", "varanasi", "lucknow"]
  },
  {
    name: "Siliguri",
    slug: "siliguri",
    region: "West Bengal",
    state: "WB",
    latitude: 26.7271,
    longitude: 88.3953,
    postalCode: "734001",
    popularRoutes: ["kolkata", "darjeeling", "jalpaiguri", "cooch-behar", "alipurduar", "malda", "raiganj", "patna", "lucknow"]
  },
  {
    name: "Howrah",
    slug: "howrah",
    region: "West Bengal",
    state: "WB",
    latitude: 22.5958,
    longitude: 88.2636,
    postalCode: "711101",
    popularRoutes: ["kolkata", "bardhaman", "hugli", "kharagpur", "durgapur", "asansol", "patna", "ranchi"]
  },
  {
    name: "Durgapur",
    slug: "durgapur",
    region: "West Bengal",
    state: "WB",
    latitude: 23.5204,
    longitude: 87.3119,
    postalCode: "713201",
    popularRoutes: ["kolkata", "asansol", "bardhaman", "bankura", "purulia", "ranchi", "dhanbad", "bokaro", "patna"]
  },
  {
    name: "Asansol",
    slug: "asansol",
    region: "West Bengal",
    state: "WB",
    latitude: 23.6739,
    longitude: 86.9524,
    postalCode: "713301",
    popularRoutes: ["kolkata", "durgapur", "bardhaman", "dhanbad", "bokaro", "ranchi", "patna", "gaya"]
  },
  {
    name: "Kharagpur",
    slug: "kharagpur",
    region: "West Bengal",
    state: "WB",
    latitude: 22.3460,
    longitude: 87.2320,
    postalCode: "721301",
    popularRoutes: ["kolkata", "howrah", "midnapore", "jhargram", "jamshedpur", "ranchi"]
  },
  {
    name: "Bardhaman",
    slug: "bardhaman",
    region: "West Bengal",
    state: "WB",
    latitude: 23.2400,
    longitude: 87.8694,
    postalCode: "713101",
    popularRoutes: ["kolkata", "durgapur", "asansol", "bankura", "purulia", "howrah"]
  },
  {
    name: "Malda",
    slug: "malda",
    region: "West Bengal",
    state: "WB",
    latitude: 25.0119,
    longitude: 88.1433,
    postalCode: "732101",
    popularRoutes: ["siliguri", "raiganj", "dalkhola", "patna", "bhagalpur", "purnia"]
  },
  {
    name: "Hugli",
    slug: "hugli",
    region: "West Bengal",
    state: "WB",
    latitude: 22.9089,
    longitude: 88.3967,
    postalCode: "712101",
    popularRoutes: ["kolkata", "howrah", "bardhaman", "ranaghat", "krishnanagar"]
  },
  {
    name: "Jalpaiguri",
    slug: "jalpaiguri",
    region: "West Bengal",
    state: "WB",
    latitude: 26.5167,
    longitude: 88.7333,
    postalCode: "735101",
    popularRoutes: ["siliguri", "cooch-behar", "alipurduar", "darjeeling", "patna"]
  },
  {
    name: "Darjeeling",
    slug: "darjeeling",
    region: "West Bengal",
    state: "WB",
    latitude: 27.0360,
    longitude: 88.2627,
    postalCode: "734101",
    popularRoutes: ["siliguri", "jalpaiguri", "kalimpong", "kurseong", "patna"]
  },
  {
    name: "Cooch Behar",
    slug: "cooch-behar",
    region: "West Bengal",
    state: "WB",
    latitude: 26.3167,
    longitude: 89.4333,
    postalCode: "736101",
    popularRoutes: ["siliguri", "jalpaiguri", "alipurduar", "patna", "purnia"]
  },
  {
    name: "Alipurduar",
    slug: "alipurduar",
    region: "West Bengal",
    state: "WB",
    latitude: 26.4833,
    longitude: 89.5167,
    postalCode: "736121",
    popularRoutes: ["siliguri", "cooch-behar", "jalpaiguri", "patna"]
  },
  {
    name: "Purulia",
    slug: "purulia",
    region: "West Bengal",
    state: "WB",
    latitude: 23.3333,
    longitude: 86.3667,
    postalCode: "723101",
    popularRoutes: ["kolkata", "bardhaman", "bankura", "ranchi", "bokaro", "dhanbad"]
  },
  {
    name: "Bankura",
    slug: "bankura",
    region: "West Bengal",
    state: "WB",
    latitude: 23.2500,
    longitude: 87.0667,
    postalCode: "722101",
    popularRoutes: ["kolkata", "bardhaman", "purulia", "durgapur", "ranchi"]
  },
  {
    name: "Midnapore",
    slug: "midnapore",
    region: "West Bengal",
    state: "WB",
    latitude: 22.4333,
    longitude: 87.3167,
    postalCode: "721101",
    popularRoutes: ["kolkata", "kharagpur", "jhargram", "howrah"]
  },
  {
    name: "Nadia",
    slug: "nadia",
    region: "West Bengal",
    state: "WB",
    latitude: 23.4710,
    longitude: 88.5565,
    postalCode: "741101",
    popularRoutes: ["kolkata", "ranaghat", "krishnanagar", "berhampore"]
  },
];
// Get all cities
export function getAllCities(): CityData[] {
  return CITIES;
}

// Get city by slug
export function getCityBySlug(slug: string): CityData | undefined {
  return CITIES.find(city => city.slug === slug);
}

// Get city by name
export function getCityByName(name: string): CityData | undefined {
  return CITIES.find(
    city => city.name.toLowerCase() === name.toLowerCase()
  );
}

// Get cities by state
export function getCitiesByState(state: string): CityData[] {
  return CITIES.filter(city => city.state === state.toUpperCase());
}

// Get cities by region
export function getCitiesByRegion(region: string): CityData[] {
  return CITIES.filter(
    city => city.region.toLowerCase() === region.toLowerCase()
  );
}

// Search cities
export function searchCities(query: string): CityData[] {
  const searchLower = query.toLowerCase();
  return CITIES.filter(
    city =>
      city.name.toLowerCase().includes(searchLower) ||
      city.region.toLowerCase().includes(searchLower) ||
      city.slug.toLowerCase().includes(searchLower)
  );
}

// Calculate distance between two cities (Haversine formula)
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Radius of Earth in kilometers
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
    Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) *
    Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return Math.round(distance * 10) / 10; // Round to 1 decimal place
}

function toRad(degrees: number): number {
  return degrees * (Math.PI / 180);
}

// Get route info between two cities
export function getRouteInfo(fromSlug: string, toSlug: string) {
  const fromCity = getCityBySlug(fromSlug);
  const toCity = getCityBySlug(toSlug);

  if (!fromCity || !toCity) {
    return null;
  }

  const distance = calculateDistance(
    fromCity.latitude,
    fromCity.longitude,
    toCity.latitude,
    toCity.longitude
  );

  // Estimate duration (assuming average speed of 60 km/h)
  const hours = Math.floor(distance / 60);
  const minutes = Math.round((distance / 60 - hours) * 60);
  const durationText = hours > 0
    ? `${hours} hour${hours > 1 ? 's' : ''} ${minutes} min`
    : `${minutes} min`;

  return {
    fromCity,
    toCity,
    distance,
    distanceText: `${Math.round(distance)} km`,
    durationText,
    priceCalculationDistance: Math.round(distance) + 2, // Add buffer
    type: 'route' as const,
  };
}

// Get popular routes for a city
export function getPopularRoutesForCity(slug: string): CityData[] {
  const city = getCityBySlug(slug);
  if (!city || !city.popularRoutes) {
    return [];
  }

  return city.popularRoutes
    .map(routeSlug => getCityBySlug(routeSlug))
    .filter((c): c is CityData => c !== undefined);
}

// Validate route (check if both cities exist)
export function isValidRoute(fromSlug: string, toSlug: string): boolean {
  const fromCity = getCityBySlug(fromSlug);
  const toCity = getCityBySlug(toSlug);

  return !!(fromCity && toCity && fromSlug !== toSlug);
}

// Generate route slug
export function generateRouteSlug(fromCity: CityData, toCity: CityData): string {
  return `cab-from-${fromCity.slug}-to-${toCity.slug}`;
}

// Parse route slug
export function parseRouteSlug(slug: string): { fromCity: string; toCity: string; type?: 'route' | 'airport' | 'circuit' } | null {
  // Pattern: cab-from-patna-to-gaya
  const routeMatch = slug.match(/^cab-from-(.+)-to-(.+)$/);
  if (routeMatch) return { fromCity: routeMatch[1], toCity: routeMatch[2], type: 'route' };

  // Pattern: patna-airport-cab-service
  const airportMatch = slug.match(/^(.+)-airport-cab-service$/);
  if (airportMatch) return { fromCity: airportMatch[1], toCity: 'airport', type: 'airport' };

  // Pattern: bihar-buddhist-circuit-cab
  const circuitMatch = slug.match(/^(.+)-buddhist-circuit-cab$/);
  if (circuitMatch) return { fromCity: circuitMatch[1], toCity: 'circuit', type: 'circuit' };

  return null;
}

// Get popular city pairs
export function getPopularCityPairs(): Array<{ from: CityData; to: CityData }> {
  const pairs: Array<{ from: CityData; to: CityData }> = [];

  CITIES.forEach(fromCity => {
    if (fromCity.popularRoutes) {
      fromCity.popularRoutes.forEach(toSlug => {
        const toCity = getCityBySlug(toSlug);
        if (toCity && fromCity.slug !== toSlug) {
          // Avoid duplicates by checking if reverse pair exists
          const reverseExists = pairs.some(pair =>
            pair.from.slug === toSlug && pair.to.slug === fromCity.slug
          );
          if (!reverseExists) {
            pairs.push({ from: fromCity, to: toCity });
          }
        }
      });
    }
  });

  return pairs;
}

// Generate SEO friendly title
export function generateSEOFriendlyTitle(fromCity: CityData, toCity: CityData): string {
  return `Cab from ${fromCity.name} to ${toCity.name} | Book Taxi ₹9/km | CabAtDoor`;
}

// Generate SEO description
export function generateSEODescription(fromCity: CityData, toCity: CityData): string {
  return `Book cab from ${fromCity.name} to ${toCity.name} starting ₹9/km. Swift Dzire ₹10/km, Sedan ₹11/km, SUV ₹14/km. One way & round trip available. 24x7 service, verified drivers.`;
}

// Generate SEO keywords
export function generateSEOKeywords(fromCity: CityData, toCity: CityData): string[] {
  return [
    `cab from ${fromCity.name} to ${toCity.name}`,
    `taxi ${fromCity.name} ${toCity.name}`,
    `car rental ${fromCity.name} to ${toCity.name}`,
    `outstation cab ${fromCity.name}`,
    `taxi service ${fromCity.name}`,
    `cab booking ${fromCity.name} ${toCity.name}`,
    `cheap cab ${fromCity.name}`,
    `affordable taxi ${fromCity.name} ${toCity.name}`,
    `one way cab ${fromCity.name}`,
    `round trip taxi ${fromCity.name}`
  ];
}