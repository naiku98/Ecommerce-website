import headphone from "../assets/wireless headphone.jpg";
import smartwatch from "../assets/smart watch.jpg";
import laptopStand from "../assets/laptop stand.jpg";
import usbCHub from "../assets/usb-c hub.avif";
import wirelessMouse from "../assets/wireless mouse.jpg";
import monitorStand from "../assets/monitor stand.avif";
import webcam from "../assets/webcam hd.jpg";
import mechanicKeyboard from "../assets/mechanic keyboard.avif";
import bluetoothSpeaker from "../assets/bluetooth speaker.avif";


 const products = [
  {
    id: 1,
    name: "Wireless Headphone",
    price: 129.50,
    image: headphone,
    brand: "SoundMax",
    category: "Audio",
    color: "Black",
    connectivity: "Bluetooth 5.3",
    batteryLife: "40 Hours",
    warranty: "1 Year",
    stock: "In Stock",
    rating: 4.8,
    shipping: "Free Shipping",
    description:
      "Premium wireless headphones with immersive sound, deep bass, noise isolation, and a long-lasting rechargeable battery."
  },

  {
    id: 2,
    name: "Smart Watch",
    price: 90.90,
    image: smartwatch,
    brand: "FitPro",
    category: "Wearables",
    color: "Black",
    display: "1.8-inch HD Touchscreen",
    batteryLife: "7 Days",
    warranty: "1 Year",
    stock: "In Stock",
    rating: 4.7,
    shipping: "Free Shipping",
    description:
      "Smartwatch with heart rate monitoring, fitness tracking, sleep analysis, call notifications, and water resistance."
  },

  {
    id: 3,
    name: "Laptop Stand",
    price: 45.00,
    image: laptopStand,
    brand: "ErgoLift",
    category: "Accessories",
    color: "Black",
    material: "Aluminium Alloy",
    compatibility: "10–17 inch Laptops",
    warranty: "6 Months",
    stock: "In Stock",
    rating: 4.6,
    shipping: "Free Shipping",
    description:
      "Strong and lightweight laptop stand that improves posture and provides better airflow to keep your laptop cool."
  },

  {
    id: 4,
    name: "USB-C Hub",
    price: 32.90,
    image: usbCHub,
    brand: "TechConnect",
    category: "Accessories",
    color: "Gray",
    ports: "HDMI, USB 3.0, SD Card, USB-C PD",
    compatibility: "Windows & Mac",
    warranty: "1 Year",
    stock: "In Stock",
    rating: 4.5,
    shipping: "Free Shipping",
    description:
      "Compact multi-port USB-C hub that expands your laptop connectivity for work, study, and entertainment."
  },

  {
    id: 5,
    name: "Wireless Mouse",
    price: 67.00,
    image: wirelessMouse,
    brand: "ClickPro",
    category: "Accessories",
    color: "White",
    connectivity: "2.4GHz Wireless",
    batteryLife: "12 Months",
    warranty: "1 Year",
    stock: "In Stock",
    rating: 4.7,
    shipping: "Free Shipping",
    description:
      "Comfortable wireless mouse with silent clicks, precise tracking, and ergonomic design for all-day use."
  },

  {
    id: 6,
    name: "Monitor Stand",
    price: 29.98,
    image: monitorStand,
    brand: "DeskMate",
    category: "Office",
    color: "White",
    material: "Engineered Wood",
    warranty: "6 Months",
    stock: "In Stock",
    rating: 4.4,
    shipping: "Free Shipping",
    description:
      "Stylish monitor stand that raises your screen to eye level while creating extra storage space underneath."
  },

  {
    id: 7,
    name: "HD Webcam",
    price: 46.00,
    image: webcam,
    brand: "VisionCam",
    category: "Electronics",
    color: "White",
    resolution: "1080p Full HD",
    microphone: "Built-in Noise Reduction",
    warranty: "1 Year",
    stock: "In Stock",
    rating: 4.6,
    shipping: "Free Shipping",
    description:
      "High-definition webcam with crystal-clear video quality, perfect for meetings, streaming, and online classes."
  },

  {
    id: 8,
    name: "Mechanical Keyboard",
    price: 79.99,
    image: mechanicKeyboard,
    brand: "KeyMaster",
    category: "Accessories",
    color: "Mixed Colors",
    switchType: "Blue Mechanical Switches",
    lighting: "RGB Backlit",
    warranty: "2 Years",
    stock: "In Stock",
    rating: 4.9,
    shipping: "Free Shipping",
    description:
      "Durable mechanical keyboard with tactile switches, customizable RGB lighting, and anti-ghosting keys."
  },

  {
    id: 9,
    name: "Bluetooth Speaker",
    price: 59.99,
    image: bluetoothSpeaker,
    brand: "BoomSound",
    category: "Audio",
    color: "Black and purple",
    connectivity: "Bluetooth 5.2",
    batteryLife: "15 Hours",
    waterproof: "IPX7 Water Resistant",
    warranty: "1 Year",
    stock: "In Stock",
    rating: 4.8,
    shipping: "Free Shipping",
    description:
      "Portable Bluetooth speaker with powerful sound, deep bass, long battery life, and water-resistant design for indoor and outdoor use."
  }
];


export function getProducts() {
  return products;
}