import emiratesLogo from '/emirates.png';
import qatarLogo from '/Qatar.png';
import vistaraLogo from '/Vistara.png';

const airlineLogos = {
  'Emirates': emiratesLogo,
  'Qatar Airways': qatarLogo,
  'Vistara': vistaraLogo,
};

const FlightData = [
  {
    "from": "Kolkata",
    "to": "Mumbai",
    "flights": [
      {
        "airline": "Emirates",
        "flightNumber": "EK721",
        "departure": "06:30",
        "arrival": "09:05",
        "duration": "2h 35m",
        "price": 8200,
        "class": ["Economy", "Business", "First"]
      },
      {
        "airline": "Qatar Airways",
        "flightNumber": "QR512",
        "departure": "10:15",
        "arrival": "12:50",
        "duration": "2h 35m",
        "price": 8700,
        "class": ["Economy", "Business"]
      },
      {
        "airline": "Vistara",
        "flightNumber": "UK851",
        "departure": "15:00",
        "arrival": "17:30",
        "duration": "2h 30m",
        "price": 7800,
        "class": ["Economy", "Business"]
      }
    ]
  },
  {
    "from": "Kolkata",
    "to": "Delhi",
    "flights": [
      {
        "airline": "Emirates",
        "flightNumber": "EK531",
        "departure": "07:20",
        "arrival": "09:55",
        "duration": "2h 35m",
        "price": 8500,
        "class": ["Economy", "Business", "First"]
      },
      {
        "airline": "Qatar Airways",
        "flightNumber": "QR344",
        "departure": "11:00",
        "arrival": "13:40",
        "duration": "2h 40m",
        "price": 8900,
        "class": ["Economy", "Business"]
      },
      {
        "airline": "Vistara",
        "flightNumber": "UK711",
        "departure": "18:30",
        "arrival": "21:00",
        "duration": "2h 30m",
        "price": 8200,
        "class": ["Economy", "Business"]
      }
    ]
  },
  {
    "from": "Kolkata",
    "to": "Bengaluru",
    "flights": [
      {
        "airline": "Emirates",
        "flightNumber": "EK409",
        "departure": "05:45",
        "arrival": "08:30",
        "duration": "2h 45m",
        "price": 8400,
        "class": ["Economy", "Business", "First"]
      },
      {
        "airline": "Qatar Airways",
        "flightNumber": "QR217",
        "departure": "13:20",
        "arrival": "16:00",
        "duration": "2h 40m",
        "price": 8800,
        "class": ["Economy", "Business"]
      },
      {
        "airline": "Vistara",
        "flightNumber": "UK821",
        "departure": "19:45",
        "arrival": "22:25",
        "duration": "2h 40m",
        "price": 7600,
        "class": ["Economy", "Business"]
      }
    ]
  },
  {
    "from": "Kolkata",
    "to": "Chennai",
    "flights": [
      {
        "airline": "Emirates",
        "flightNumber": "EK603",
        "departure": "06:15",
        "arrival": "08:55",
        "duration": "2h 40m",
        "price": 8300,
        "class": ["Economy", "Business"]
      },
      {
        "airline": "Qatar Airways",
        "flightNumber": "QR414",
        "departure": "09:30",
        "arrival": "12:00",
        "duration": "2h 30m",
        "price": 8700,
        "class": ["Economy", "Business"]
      },
      {
        "airline": "Vistara",
        "flightNumber": "UK933",
        "departure": "17:20",
        "arrival": "19:50",
        "duration": "2h 30m",
        "price": 7500,
        "class": ["Economy", "Business"]
      }
    ]
  },
  {
    "from": "Kolkata",
    "to": "Hyderabad",
    "flights": [
      {
        "airline": "Emirates",
        "flightNumber": "EK445",
        "departure": "08:10",
        "arrival": "10:55",
        "duration": "2h 45m",
        "price": 8500,
        "class": ["Economy", "Business"]
      },
      {
        "airline": "Qatar Airways",
        "flightNumber": "QR629",
        "departure": "12:40",
        "arrival": "15:10",
        "duration": "2h 30m",
        "price": 8800,
        "class": ["Economy", "Business"]
      },
      {
        "airline": "Vistara",
        "flightNumber": "UK973",
        "departure": "20:00",
        "arrival": "22:40",
        "duration": "2h 40m",
        "price": 7900,
        "class": ["Economy", "Business"]
      }
    ]
  }
];

export default FlightData;
export { airlineLogos };