const datasetData = [
  {
    "id": 1,
    "amount": 3197.49,
    "location": "Bogot\u00e1",
    "hour": 23,
    "cardPresent": false,
    "pastTx": 3,
    "ipRiskScore": 0.22,
    "isFraud": 1
  },
  {
    "id": 2,
    "amount": 3682.62,
    "location": "Villavicencio",
    "hour": 2,
    "cardPresent": false,
    "pastTx": 0,
    "ipRiskScore": 0.03,
    "isFraud": 1
  },
  {
    "id": 3,
    "amount": 1093.97,
    "location": "Villavicencio",
    "hour": 19,
    "cardPresent": true,
    "pastTx": 8,
    "ipRiskScore": 0.2,
    "isFraud": 0
  },
  {
    "id": 4,
    "amount": 3249.77,
    "location": "Villavicencio",
    "hour": 13,
    "cardPresent": true,
    "pastTx": 7,
    "ipRiskScore": 0.59,
    "isFraud": 1
  },
  {
    "id": 5,
    "amount": 4047.34,
    "location": "Bogot\u00e1",
    "hour": 5,
    "cardPresent": false,
    "pastTx": 5,
    "ipRiskScore": 0.28,
    "isFraud": 1
  },
  {
    "id": 6,
    "amount": 1077.35,
    "location": "Bucaramanga",
    "hour": 3,
    "cardPresent": true,
    "pastTx": 6,
    "ipRiskScore": 0.1,
    "isFraud": 0
  },
  {
    "id": 7,
    "amount": 4237.62,
    "location": "Santa Marta",
    "hour": 8,
    "cardPresent": true,
    "pastTx": 7,
    "ipRiskScore": 0.54,
    "isFraud": 1
  },
  {
    "id": 8,
    "amount": 4865.61,
    "location": "Pereira",
    "hour": 2,
    "cardPresent": false,
    "pastTx": 10,
    "ipRiskScore": 0.62,
    "isFraud": 1
  },
  {
    "id": 9,
    "amount": 4308.67,
    "location": "Santa Marta",
    "hour": 6,
    "cardPresent": true,
    "pastTx": 0,
    "ipRiskScore": 0.66,
    "isFraud": 1
  },
  {
    "id": 10,
    "amount": 3865.57,
    "location": "Medell\u00edn",
    "hour": 7,
    "cardPresent": true,
    "pastTx": 6,
    "ipRiskScore": 0.28,
    "isFraud": 1
  },
  {
    "id": 11,
    "amount": 3178.79,
    "location": "Bucaramanga",
    "hour": 5,
    "cardPresent": false,
    "pastTx": 5,
    "ipRiskScore": 0.21,
    "isFraud": 1
  },
  {
    "id": 12,
    "amount": 1335.62,
    "location": "Medell\u00edn",
    "hour": 19,
    "cardPresent": true,
    "pastTx": 8,
    "ipRiskScore": 0.73,
    "isFraud": 0
  },
  {
    "id": 13,
    "amount": 817.85,
    "location": "Pereira",
    "hour": 8,
    "cardPresent": true,
    "pastTx": 10,
    "ipRiskScore": 0.32,
    "isFraud": 0
  },
  {
    "id": 14,
    "amount": 3841.8,
    "location": "Bogot\u00e1",
    "hour": 7,
    "cardPresent": true,
    "pastTx": 5,
    "ipRiskScore": 0.4,
    "isFraud": 1
  },
  {
    "id": 15,
    "amount": 331.88,
    "location": "Santa Marta",
    "hour": 22,
    "cardPresent": false,
    "pastTx": 3,
    "ipRiskScore": 0.66,
    "isFraud": 0
  },
  {
    "id": 16,
    "amount": 1978.76,
    "location": "Manizales",
    "hour": 4,
    "cardPresent": false,
    "pastTx": 2,
    "ipRiskScore": 0.25,
    "isFraud": 0
  },
  {
    "id": 17,
    "amount": 2807.28,
    "location": "Cartagena",
    "hour": 23,
    "cardPresent": false,
    "pastTx": 9,
    "ipRiskScore": 0.4,
    "isFraud": 1
  },
  {
    "id": 18,
    "amount": 1097.38,
    "location": "Cali",
    "hour": 16,
    "cardPresent": false,
    "pastTx": 1,
    "ipRiskScore": 0.76,
    "isFraud": 0
  },
  {
    "id": 19,
    "amount": 4305.65,
    "location": "Cali",
    "hour": 20,
    "cardPresent": true,
    "pastTx": 10,
    "ipRiskScore": 0.42,
    "isFraud": 1
  },
  {
    "id": 20,
    "amount": 318.58,
    "location": "Pereira",
    "hour": 19,
    "cardPresent": false,
    "pastTx": 8,
    "ipRiskScore": 0.25,
    "isFraud": 1
  },
  {
    "id": 21,
    "amount": 2766.58,
    "location": "Bogot\u00e1",
    "hour": 21,
    "cardPresent": true,
    "pastTx": 10,
    "ipRiskScore": 0.88,
    "isFraud": 1
  },
  {
    "id": 22,
    "amount": 3754.64,
    "location": "Bucaramanga",
    "hour": 3,
    "cardPresent": false,
    "pastTx": 6,
    "ipRiskScore": 0.16,
    "isFraud": 1
  },
  {
    "id": 23,
    "amount": 17.22,
    "location": "Cartagena",
    "hour": 16,
    "cardPresent": true,
    "pastTx": 8,
    "ipRiskScore": 0.91,
    "isFraud": 1
  },
  {
    "id": 24,
    "amount": 4352.72,
    "location": "Cartagena",
    "hour": 20,
    "cardPresent": true,
    "pastTx": 2,
    "ipRiskScore": 0.37,
    "isFraud": 1
  },
  {
    "id": 25,
    "amount": 808.58,
    "location": "Villavicencio",
    "hour": 0,
    "cardPresent": false,
    "pastTx": 7,
    "ipRiskScore": 0.02,
    "isFraud": 1
  },
  {
    "id": 26,
    "amount": 4645.56,
    "location": "Cartagena",
    "hour": 7,
    "cardPresent": true,
    "pastTx": 3,
    "ipRiskScore": 0.88,
    "isFraud": 1
  },
  {
    "id": 27,
    "amount": 4734.8,
    "location": "Medell\u00edn",
    "hour": 23,
    "cardPresent": false,
    "pastTx": 1,
    "ipRiskScore": 0.98,
    "isFraud": 1
  },
  {
    "id": 28,
    "amount": 2664.0,
    "location": "Cali",
    "hour": 4,
    "cardPresent": false,
    "pastTx": 8,
    "ipRiskScore": 0.17,
    "isFraud": 1
  },
  {
    "id": 29,
    "amount": 2638.84,
    "location": "Santa Marta",
    "hour": 13,
    "cardPresent": true,
    "pastTx": 8,
    "ipRiskScore": 0.76,
    "isFraud": 0
  },
  {
    "id": 30,
    "amount": 3449.65,
    "location": "Cartagena",
    "hour": 12,
    "cardPresent": false,
    "pastTx": 7,
    "ipRiskScore": 0.9,
    "isFraud": 1
  },
  {
    "id": 31,
    "amount": 2257.98,
    "location": "Barranquilla",
    "hour": 7,
    "cardPresent": true,
    "pastTx": 5,
    "ipRiskScore": 0.02,
    "isFraud": 0
  },
  {
    "id": 32,
    "amount": 2770.05,
    "location": "Santa Marta",
    "hour": 7,
    "cardPresent": true,
    "pastTx": 1,
    "ipRiskScore": 0.71,
    "isFraud": 0
  },
  {
    "id": 33,
    "amount": 295.31,
    "location": "Medell\u00edn",
    "hour": 1,
    "cardPresent": false,
    "pastTx": 1,
    "ipRiskScore": 0.51,
    "isFraud": 0
  },
  {
    "id": 34,
    "amount": 1393.11,
    "location": "Manizales",
    "hour": 6,
    "cardPresent": true,
    "pastTx": 9,
    "ipRiskScore": 0.58,
    "isFraud": 0
  },
  {
    "id": 35,
    "amount": 1215.74,
    "location": "Manizales",
    "hour": 13,
    "cardPresent": true,
    "pastTx": 1,
    "ipRiskScore": 0.1,
    "isFraud": 0
  },
  {
    "id": 36,
    "amount": 2155.82,
    "location": "Pereira",
    "hour": 13,
    "cardPresent": false,
    "pastTx": 0,
    "ipRiskScore": 0.67,
    "isFraud": 1
  },
  {
    "id": 37,
    "amount": 4920.84,
    "location": "Medell\u00edn",
    "hour": 1,
    "cardPresent": false,
    "pastTx": 5,
    "ipRiskScore": 0.8,
    "isFraud": 1
  },
  {
    "id": 38,
    "amount": 547.24,
    "location": "Barranquilla",
    "hour": 6,
    "cardPresent": false,
    "pastTx": 2,
    "ipRiskScore": 0.42,
    "isFraud": 0
  },
  {
    "id": 39,
    "amount": 1393.45,
    "location": "Barranquilla",
    "hour": 2,
    "cardPresent": false,
    "pastTx": 8,
    "ipRiskScore": 0.1,
    "isFraud": 1
  },
  {
    "id": 40,
    "amount": 3261.07,
    "location": "Villavicencio",
    "hour": 0,
    "cardPresent": true,
    "pastTx": 3,
    "ipRiskScore": 0.17,
    "isFraud": 1
  },
  {
    "id": 41,
    "amount": 2428.72,
    "location": "Barranquilla",
    "hour": 12,
    "cardPresent": true,
    "pastTx": 2,
    "ipRiskScore": 0.38,
    "isFraud": 0
  },
  {
    "id": 42,
    "amount": 4926.56,
    "location": "Cartagena",
    "hour": 14,
    "cardPresent": false,
    "pastTx": 6,
    "ipRiskScore": 0.7,
    "isFraud": 1
  },
  {
    "id": 43,
    "amount": 3652.8,
    "location": "Villavicencio",
    "hour": 21,
    "cardPresent": false,
    "pastTx": 2,
    "ipRiskScore": 0.19,
    "isFraud": 1
  },
  {
    "id": 44,
    "amount": 1089.29,
    "location": "Bogot\u00e1",
    "hour": 18,
    "cardPresent": true,
    "pastTx": 5,
    "ipRiskScore": 0.06,
    "isFraud": 0
  },
  {
    "id": 45,
    "amount": 2921.3,
    "location": "Villavicencio",
    "hour": 16,
    "cardPresent": true,
    "pastTx": 0,
    "ipRiskScore": 0.96,
    "isFraud": 1
  },
  {
    "id": 46,
    "amount": 401.48,
    "location": "Cali",
    "hour": 2,
    "cardPresent": true,
    "pastTx": 10,
    "ipRiskScore": 0.86,
    "isFraud": 1
  },
  {
    "id": 47,
    "amount": 2019.47,
    "location": "Santa Marta",
    "hour": 7,
    "cardPresent": true,
    "pastTx": 9,
    "ipRiskScore": 0.08,
    "isFraud": 0
  },
  {
    "id": 48,
    "amount": 3287.21,
    "location": "Santa Marta",
    "hour": 16,
    "cardPresent": false,
    "pastTx": 4,
    "ipRiskScore": 0.2,
    "isFraud": 1
  },
  {
    "id": 49,
    "amount": 3581.24,
    "location": "Barranquilla",
    "hour": 8,
    "cardPresent": false,
    "pastTx": 2,
    "ipRiskScore": 0.67,
    "isFraud": 1
  },
  {
    "id": 50,
    "amount": 1500.69,
    "location": "Bucaramanga",
    "hour": 2,
    "cardPresent": true,
    "pastTx": 7,
    "ipRiskScore": 0.62,
    "isFraud": 0
  },
  {
    "id": 51,
    "amount": 2815.41,
    "location": "Medell\u00edn",
    "hour": 2,
    "cardPresent": true,
    "pastTx": 8,
    "ipRiskScore": 0.27,
    "isFraud": 0
  },
  {
    "id": 52,
    "amount": 4666.36,
    "location": "Medell\u00edn",
    "hour": 7,
    "cardPresent": false,
    "pastTx": 4,
    "ipRiskScore": 0.16,
    "isFraud": 1
  },
  {
    "id": 53,
    "amount": 4168.89,
    "location": "Cartagena",
    "hour": 19,
    "cardPresent": true,
    "pastTx": 10,
    "ipRiskScore": 0.82,
    "isFraud": 1
  },
  {
    "id": 54,
    "amount": 1497.59,
    "location": "Medell\u00edn",
    "hour": 4,
    "cardPresent": false,
    "pastTx": 1,
    "ipRiskScore": 0.89,
    "isFraud": 1
  },
  {
    "id": 55,
    "amount": 3712.34,
    "location": "Cali",
    "hour": 8,
    "cardPresent": false,
    "pastTx": 9,
    "ipRiskScore": 0.21,
    "isFraud": 1
  },
  {
    "id": 56,
    "amount": 1715.06,
    "location": "Cartagena",
    "hour": 16,
    "cardPresent": false,
    "pastTx": 4,
    "ipRiskScore": 0.91,
    "isFraud": 1
  },
  {
    "id": 57,
    "amount": 4230.67,
    "location": "Medell\u00edn",
    "hour": 20,
    "cardPresent": false,
    "pastTx": 4,
    "ipRiskScore": 0.04,
    "isFraud": 1
  },
  {
    "id": 58,
    "amount": 1668.45,
    "location": "Cali",
    "hour": 20,
    "cardPresent": false,
    "pastTx": 2,
    "ipRiskScore": 0.74,
    "isFraud": 0
  },
  {
    "id": 59,
    "amount": 2758.85,
    "location": "Pereira",
    "hour": 17,
    "cardPresent": true,
    "pastTx": 1,
    "ipRiskScore": 0.08,
    "isFraud": 0
  },
  {
    "id": 60,
    "amount": 4415.65,
    "location": "Cali",
    "hour": 17,
    "cardPresent": true,
    "pastTx": 5,
    "ipRiskScore": 0.58,
    "isFraud": 1
  },
  {
    "id": 61,
    "amount": 741.32,
    "location": "Cali",
    "hour": 1,
    "cardPresent": false,
    "pastTx": 5,
    "ipRiskScore": 0.9,
    "isFraud": 1
  },
  {
    "id": 62,
    "amount": 3980.82,
    "location": "Bogot\u00e1",
    "hour": 11,
    "cardPresent": true,
    "pastTx": 10,
    "ipRiskScore": 0.25,
    "isFraud": 1
  },
  {
    "id": 63,
    "amount": 514.87,
    "location": "Villavicencio",
    "hour": 13,
    "cardPresent": true,
    "pastTx": 3,
    "ipRiskScore": 0.86,
    "isFraud": 1
  },
  {
    "id": 64,
    "amount": 4881.05,
    "location": "Cali",
    "hour": 13,
    "cardPresent": true,
    "pastTx": 2,
    "ipRiskScore": 0.74,
    "isFraud": 1
  },
  {
    "id": 65,
    "amount": 1661.6,
    "location": "Pereira",
    "hour": 21,
    "cardPresent": true,
    "pastTx": 4,
    "ipRiskScore": 0.16,
    "isFraud": 0
  },
  {
    "id": 66,
    "amount": 3506.69,
    "location": "Pereira",
    "hour": 1,
    "cardPresent": false,
    "pastTx": 3,
    "ipRiskScore": 0.2,
    "isFraud": 1
  },
  {
    "id": 67,
    "amount": 4592.34,
    "location": "Bucaramanga",
    "hour": 9,
    "cardPresent": true,
    "pastTx": 3,
    "ipRiskScore": 0.02,
    "isFraud": 1
  },
  {
    "id": 68,
    "amount": 966.46,
    "location": "Bucaramanga",
    "hour": 8,
    "cardPresent": true,
    "pastTx": 4,
    "ipRiskScore": 0.35,
    "isFraud": 0
  },
  {
    "id": 69,
    "amount": 2547.52,
    "location": "Villavicencio",
    "hour": 10,
    "cardPresent": true,
    "pastTx": 1,
    "ipRiskScore": 0.88,
    "isFraud": 1
  },
  {
    "id": 70,
    "amount": 1306.81,
    "location": "Santa Marta",
    "hour": 8,
    "cardPresent": true,
    "pastTx": 1,
    "ipRiskScore": 0.6,
    "isFraud": 0
  },
  {
    "id": 71,
    "amount": 1729.09,
    "location": "Bucaramanga",
    "hour": 13,
    "cardPresent": true,
    "pastTx": 6,
    "ipRiskScore": 0.9,
    "isFraud": 1
  },
  {
    "id": 72,
    "amount": 951.2,
    "location": "Bogot\u00e1",
    "hour": 22,
    "cardPresent": false,
    "pastTx": 0,
    "ipRiskScore": 0.52,
    "isFraud": 0
  },
  {
    "id": 73,
    "amount": 4032.75,
    "location": "Barranquilla",
    "hour": 11,
    "cardPresent": false,
    "pastTx": 1,
    "ipRiskScore": 0.95,
    "isFraud": 1
  },
  {
    "id": 74,
    "amount": 4603.93,
    "location": "Santa Marta",
    "hour": 10,
    "cardPresent": true,
    "pastTx": 4,
    "ipRiskScore": 0.51,
    "isFraud": 1
  },
  {
    "id": 75,
    "amount": 3334.8,
    "location": "Bucaramanga",
    "hour": 12,
    "cardPresent": false,
    "pastTx": 8,
    "ipRiskScore": 0.13,
    "isFraud": 1
  },
  {
    "id": 76,
    "amount": 2102.81,
    "location": "Pereira",
    "hour": 21,
    "cardPresent": true,
    "pastTx": 9,
    "ipRiskScore": 0.57,
    "isFraud": 0
  },
  {
    "id": 77,
    "amount": 2030.97,
    "location": "Bogot\u00e1",
    "hour": 9,
    "cardPresent": false,
    "pastTx": 3,
    "ipRiskScore": 0.43,
    "isFraud": 1
  },
  {
    "id": 78,
    "amount": 2900.34,
    "location": "Bucaramanga",
    "hour": 14,
    "cardPresent": false,
    "pastTx": 7,
    "ipRiskScore": 0.68,
    "isFraud": 1
  },
  {
    "id": 79,
    "amount": 2556.36,
    "location": "Cali",
    "hour": 21,
    "cardPresent": true,
    "pastTx": 4,
    "ipRiskScore": 0.52,
    "isFraud": 0
  },
  {
    "id": 80,
    "amount": 3165.07,
    "location": "Bucaramanga",
    "hour": 2,
    "cardPresent": true,
    "pastTx": 10,
    "ipRiskScore": 0.31,
    "isFraud": 1
  },
  {
    "id": 81,
    "amount": 4033.01,
    "location": "Cali",
    "hour": 0,
    "cardPresent": true,
    "pastTx": 3,
    "ipRiskScore": 0.98,
    "isFraud": 1
  },
  {
    "id": 82,
    "amount": 3056.76,
    "location": "Medell\u00edn",
    "hour": 14,
    "cardPresent": false,
    "pastTx": 10,
    "ipRiskScore": 0.58,
    "isFraud": 1
  },
  {
    "id": 83,
    "amount": 3592.01,
    "location": "Pereira",
    "hour": 15,
    "cardPresent": false,
    "pastTx": 3,
    "ipRiskScore": 0.15,
    "isFraud": 1
  },
  {
    "id": 84,
    "amount": 3438.42,
    "location": "Medell\u00edn",
    "hour": 13,
    "cardPresent": true,
    "pastTx": 2,
    "ipRiskScore": 0.8,
    "isFraud": 1
  },
  {
    "id": 85,
    "amount": 3479.86,
    "location": "Manizales",
    "hour": 1,
    "cardPresent": true,
    "pastTx": 1,
    "ipRiskScore": 0.46,
    "isFraud": 1
  },
  {
    "id": 86,
    "amount": 4007.28,
    "location": "Villavicencio",
    "hour": 17,
    "cardPresent": false,
    "pastTx": 7,
    "ipRiskScore": 0.61,
    "isFraud": 1
  },
  {
    "id": 87,
    "amount": 3596.65,
    "location": "Villavicencio",
    "hour": 13,
    "cardPresent": false,
    "pastTx": 2,
    "ipRiskScore": 0.74,
    "isFraud": 1
  },
  {
    "id": 88,
    "amount": 2373.9,
    "location": "Cartagena",
    "hour": 7,
    "cardPresent": false,
    "pastTx": 8,
    "ipRiskScore": 0.48,
    "isFraud": 1
  },
  {
    "id": 89,
    "amount": 1196.99,
    "location": "Manizales",
    "hour": 2,
    "cardPresent": false,
    "pastTx": 3,
    "ipRiskScore": 0.27,
    "isFraud": 0
  },
  {
    "id": 90,
    "amount": 1599.23,
    "location": "Villavicencio",
    "hour": 2,
    "cardPresent": true,
    "pastTx": 2,
    "ipRiskScore": 0.23,
    "isFraud": 0
  },
  {
    "id": 91,
    "amount": 3470.06,
    "location": "Barranquilla",
    "hour": 2,
    "cardPresent": false,
    "pastTx": 6,
    "ipRiskScore": 0.33,
    "isFraud": 1
  },
  {
    "id": 92,
    "amount": 2330.16,
    "location": "Bogot\u00e1",
    "hour": 6,
    "cardPresent": false,
    "pastTx": 6,
    "ipRiskScore": 0.9,
    "isFraud": 1
  },
  {
    "id": 93,
    "amount": 2920.81,
    "location": "Bogot\u00e1",
    "hour": 18,
    "cardPresent": false,
    "pastTx": 7,
    "ipRiskScore": 0.01,
    "isFraud": 1
  },
  {
    "id": 94,
    "amount": 1759.44,
    "location": "Pereira",
    "hour": 13,
    "cardPresent": true,
    "pastTx": 7,
    "ipRiskScore": 0.22,
    "isFraud": 0
  },
  {
    "id": 95,
    "amount": 2179.74,
    "location": "Bogot\u00e1",
    "hour": 12,
    "cardPresent": false,
    "pastTx": 10,
    "ipRiskScore": 0.68,
    "isFraud": 1
  },
  {
    "id": 96,
    "amount": 2022.18,
    "location": "Cali",
    "hour": 14,
    "cardPresent": true,
    "pastTx": 9,
    "ipRiskScore": 0.53,
    "isFraud": 0
  },
  {
    "id": 97,
    "amount": 4534.74,
    "location": "Santa Marta",
    "hour": 18,
    "cardPresent": true,
    "pastTx": 1,
    "ipRiskScore": 0.64,
    "isFraud": 1
  },
  {
    "id": 98,
    "amount": 679.36,
    "location": "Manizales",
    "hour": 5,
    "cardPresent": true,
    "pastTx": 4,
    "ipRiskScore": 0.38,
    "isFraud": 0
  },
  {
    "id": 99,
    "amount": 1059.09,
    "location": "Bucaramanga",
    "hour": 10,
    "cardPresent": false,
    "pastTx": 4,
    "ipRiskScore": 0.75,
    "isFraud": 0
  },
  {
    "id": 100,
    "amount": 4159.79,
    "location": "Cartagena",
    "hour": 2,
    "cardPresent": false,
    "pastTx": 0,
    "ipRiskScore": 0.75,
    "isFraud": 1
  }
];
