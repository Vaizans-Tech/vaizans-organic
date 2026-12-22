// Bangladesh Cities and Districts Data

export const bdLocations = {
  Dhaka: [
    "Dhaka",
    "Gazipur",
    "Narayanganj",
    "Tangail",
    "Kishoreganj",
    "Manikganj",
    "Munshiganj",
    "Narsingdi",
    "Rajbari",
    "Madaripur",
    "Gopalganj",
    "Faridpur",
    "Shariatpur"
  ],
  Chittagong: [
    "Chittagong",
    "Cox's Bazar",
    "Rangamati",
    "Bandarban",
    "Khagrachhari",
    "Feni",
    "Lakshmipur",
    "Comilla",
    "Noakhali",
    "Brahmanbaria",
    "Chandpur"
  ],
  Rajshahi: [
    "Rajshahi",
    "Bogra",
    "Pabna",
    "Sirajganj",
    "Natore",
    "Naogaon",
    "Chapainawabganj",
    "Joypurhat"
  ],
  Khulna: [
    "Khulna",
    "Jessore",
    "Satkhira",
    "Bagerhat",
    "Jhenaidah",
    "Magura",
    "Kushtia",
    "Chuadanga",
    "Meherpur",
    "Narail"
  ],
  Barishal: [
    "Barishal",
    "Patuakhali",
    "Bhola",
    "Pirojpur",
    "Jhalokati",
    "Barguna"
  ],
  Sylhet: [
    "Sylhet",
    "Moulvibazar",
    "Habiganj",
    "Sunamganj"
  ],
  Rangpur: [
    "Rangpur",
    "Dinajpur",
    "Kurigram",
    "Lalmonirhat",
    "Nilphamari",
    "Gaibandha",
    "Thakurgaon",
    "Panchagarh"
  ],
  Mymensingh: [
    "Mymensingh",
    "Jamalpur",
    "Netrokona",
    "Sherpur"
  ]
};

// Get all cities
export const getAllCities = () => {
  return Object.keys(bdLocations);
};

// Get districts by city
export const getDistrictsByCity = (city) => {
  return bdLocations[city] || [];
};

// Get all districts (flat array)
export const getAllDistricts = () => {
  return Object.values(bdLocations).flat();
};

// Search cities
export const searchCities = (query) => {
  if (!query) return getAllCities();
  const lowerQuery = query.toLowerCase();
  return getAllCities().filter(city =>
    city.toLowerCase().includes(lowerQuery)
  );
};

// Search districts
export const searchDistricts = (query, selectedCity = null) => {
  const districts = selectedCity
    ? getDistrictsByCity(selectedCity)
    : getAllDistricts();

  if (!query) return districts;
  const lowerQuery = query.toLowerCase();
  return districts.filter(district =>
    district.toLowerCase().includes(lowerQuery)
  );
};

// The division ("city" column in orders) a district belongs to
export const divisionForDistrict = (district) =>
  getAllCities().find((city) => bdLocations[city].includes(district)) || "";
