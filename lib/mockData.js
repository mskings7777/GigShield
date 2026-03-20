export const mockWorker = {
  id: "wkr_12345",
  name: "Rahul",
  phone: "+91 9876543210",
  platform: "Swiggy",
  city: "Bangalore",
  zone: "Indiranagar",
  avgDailyEarnings: 500,
  workingHours: "10AM - 8PM",
};

export const mockRisk = {
  score: 65,
  factors: {
    weather: 30,
    flood: 25,
    pollution: 20,
    social: 15,
    traffic: 10,
  },
};

export const mockWeather = {
  temp: 28,
  condition: "Heavy Rain",
  rainfall: "15mm",
  icon: "cloud-rain",
};

export const mockAqi = {
  value: 145,
  category: "Unhealthy",
};

export const mockPlans = [
  { id: "basic", name: "Basic", premium: 20, coverage: 400, desc: "Essential coverage", style: "subtle" },
  { id: "standard", name: "Standard", premium: 30, coverage: 550, desc: "Balanced protection", style: "default" },
  { id: "enhanced", name: "Enhanced", premium: 40, coverage: 700, desc: "Recommended for monsoons", style: "recommended" },
  { id: "premium", name: "Premium", premium: 55, coverage: 950, desc: "Maximum peace of mind", style: "gold" },
];

export const mockPolicy = {
  id: "pol_999",
  planId: "standard",
  planName: "Standard Plan",
  premium: 30,
  coverageLimit: 700,
  coverageUsed: 350,
  daysRemaining: 14,
  status: "Active",
};

export const mockClaims = [
  { id: "clm_1", trigger: "Heavy Rain", amount: 150, status: "Approved", timestamp: "2024-03-20T14:30:00Z", icon: "cloud-rain", fraudScore: 12 },
  { id: "clm_2", trigger: "Pollution Alert", amount: 200, status: "Pending", timestamp: "2024-03-18T09:15:00Z", icon: "smog", fraudScore: 45 },
  { id: "clm_3", trigger: "Curfew", amount: 0, status: "Rejected", timestamp: "2024-03-15T18:00:00Z", icon: "alert-triangle", fraudScore: 89 },
];

export const mockDemandDrop = {
  percentage: 42,
  trend: "down",
};

export const mockAdminStats = {
  totalWorkers: 15234,
  activePolicies: 8450,
  weeklyPremiums: 245000,
  totalPayouts: 112000,
};

export const mockAdminEvents = [
  { id: "evt_1", title: "Waterlogging reported", zone: "Koramangala", severity: "High", demandDrop: 45 },
  { id: "evt_2", title: "Protest near Town Hall", zone: "Central", severity: "Medium", demandDrop: 25 },
];
