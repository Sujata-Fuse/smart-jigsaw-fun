import lion from "@/assets/puzzles/lion.jpg";
import earth from "@/assets/puzzles/earth.jpg";
import airplane from "@/assets/puzzles/airplane.jpg";
import elephant from "@/assets/puzzles/elephant.jpg";
import rainbow from "@/assets/puzzles/rainbow.jpg";
import doctor from "@/assets/puzzles/doctor.jpg";
import tiger from "@/assets/puzzles/tiger.jpg";
import moon from "@/assets/puzzles/moon.jpg";
import train from "@/assets/puzzles/train.jpg";
import panda from "@/assets/puzzles/panda.jpg";
import tree from "@/assets/puzzles/tree.jpg";
import firetruck from "@/assets/puzzles/firetruck.jpg";
import dolphin from "@/assets/puzzles/dolphin.jpg";
import sun from "@/assets/puzzles/sun.jpg";
import police from "@/assets/puzzles/police.jpg";
import penguin from "@/assets/puzzles/penguin.jpg";
import ocean from "@/assets/puzzles/ocean.jpg";
import rocket from "@/assets/puzzles/rocket.jpg";
import giraffe from "@/assets/puzzles/giraffe.jpg";
import volcano from "@/assets/puzzles/volcano.jpg";
import farmer from "@/assets/puzzles/farmer.jpg";
import owl from "@/assets/puzzles/owl.jpg";
import mountain from "@/assets/puzzles/mountain.jpg";
import ship from "@/assets/puzzles/ship.jpg";
import bicycle from "@/assets/puzzles/bicycle.jpg";
import teacher from "@/assets/puzzles/teacher.jpg";
import globe from "@/assets/puzzles/globe.jpg";
import chef from "@/assets/puzzles/chef.jpg";
import computer from "@/assets/puzzles/computer.jpg";
import firefighter from "@/assets/puzzles/firefighter.jpg";

export type Category =
  "monument" | "animal" | "nature" | "vehicle" | "profession" | "space" | "object";

export interface Level {
  id: number;
  name: string;
  category: Category;
  image: string;
  facts: string[];
}

// Monuments use real Unsplash photographs. All other categories use
// child-friendly animated illustrations generated for this app.
const u = (id: string, w = 800) =>
  `https://images.unsplash.com/${id}?w=${w}&h=${w}&fit=crop&auto=format&q=80`;

export const LEVELS: Level[] = [
  {
    id: 1,
    name: "Taj Mahal",
    category: "monument",
    image: u("photo-1564507592333-c60657eea523"),
    facts: [
      "The Taj Mahal is made of white marble and is one of the Seven Wonders of the World.",
      "It was built by Emperor Shah Jahan in memory of his wife Mumtaz Mahal.",
      "It took around 20,000 workers and 22 years to complete.",
    ],
  },
  {
    id: 2,
    name: "Lion",
    category: "animal",
    image: lion,
    facts: [
      "Lions are called the King of the Jungle.",
      "A lion's roar can be heard from 8 km away!",
      "Lions live in groups called prides.",
    ],
  },
  {
    id: 3,
    name: "Earth",
    category: "space",
    image: earth,
    facts: [
      "Earth is the only planet known to have life.",
      "About 71% of Earth's surface is covered with water.",
      "Earth takes 365 days to travel around the Sun.",
    ],
  },
  {
    id: 4,
    name: "Airplane",
    category: "vehicle",
    image: airplane,
    facts: [
      "Airplanes can fly higher than the clouds.",
      "The Wright Brothers built the first airplane in 1903.",
      "Some planes can carry over 800 people!",
    ],
  },
  {
    id: 5,
    name: "Red Fort",
    category: "monument",
    image: u("photo-1705861144413-f02e38354648"),
    facts: [
      "The Red Fort is made of red sandstone and is in Delhi, India.",
      "India's Prime Minister hoists the flag here every Independence Day.",
      "It was built by Emperor Shah Jahan in 1648.",
    ],
  },
  {
    id: 6,
    name: "Elephant",
    category: "animal",
    image: elephant,
    facts: [
      "Elephants are the largest land animals on Earth.",
      "They use their trunks to drink water and pick up food.",
      "Elephants have an amazing memory!",
    ],
  },
  {
    id: 7,
    name: "Rainbow",
    category: "nature",
    image: rainbow,
    facts: [
      "Rainbows have 7 colors: Red, Orange, Yellow, Green, Blue, Indigo, Violet.",
      "Rainbows form when sunlight passes through raindrops.",
      "You can never reach the end of a rainbow!",
    ],
  },
  {
    id: 8,
    name: "Doctor",
    category: "profession",
    image: doctor,
    facts: [
      "Doctors help us stay healthy and treat us when we're sick.",
      "They use a stethoscope to listen to our heartbeat.",
      "Doctors study for many years to learn their job.",
    ],
  },
  {
    id: 9,
    name: "Eiffel Tower",
    category: "monument",
    image: u("photo-1511739001486-6bfe10ce785f"),
    facts: [
      "The Eiffel Tower is in Paris, France.",
      "It is 330 meters tall, about as tall as an 81-story building.",
      "It was built in 1889 and has over 18,000 iron pieces.",
    ],
  },
  {
    id: 10,
    name: "Tiger",
    category: "animal",
    image: tiger,
    facts: [
      "Tigers are the largest wild cats in the world.",
      "Every tiger has unique stripes, like our fingerprints.",
      "Tigers are great swimmers and love water!",
    ],
  },
  {
    id: 11,
    name: "Moon",
    category: "space",
    image: moon,
    facts: [
      "The Moon is Earth's only natural satellite.",
      "Astronauts first walked on the Moon in 1969.",
      "The Moon has no air or water.",
    ],
  },
  {
    id: 12,
    name: "Train",
    category: "vehicle",
    image: train,
    facts: [
      "Trains run on tracks called rails.",
      "The fastest trains can travel over 400 km/h!",
      "Trains can carry hundreds of people at once.",
    ],
  },
  {
    id: 13,
    name: "India Gate",
    category: "monument",
    image: u("photo-1597040663342-c1fb3ed40a31"),
    facts: [
      "India Gate is a war memorial in New Delhi, India.",
      "It is 42 meters tall and honors brave soldiers.",
      "It was designed by Sir Edwin Lutyens.",
    ],
  },
  {
    id: 14,
    name: "Panda",
    category: "animal",
    image: panda,
    facts: [
      "Pandas eat bamboo almost all day long.",
      "Baby pandas are pink when they are born!",
      "Pandas live in the mountains of China.",
    ],
  },
  {
    id: 15,
    name: "Tree",
    category: "nature",
    image: tree,
    facts: [
      "Trees give us oxygen to breathe.",
      "Some trees can live for thousands of years!",
      "Trees are home to many birds and animals.",
    ],
  },
  {
    id: 16,
    name: "Fire Truck",
    category: "vehicle",
    image: firetruck,
    facts: [
      "Fire trucks help put out fires and save people.",
      "They have long ladders to reach tall buildings.",
      "Their sirens warn people to make way.",
    ],
  },
  {
    id: 17,
    name: "Great Wall of China",
    category: "monument",
    image: u("photo-1508804185872-d7badad00f7d"),
    facts: [
      "The Great Wall of China is over 21,000 km long!",
      "It was built more than 2,000 years ago.",
      "It is one of the Seven Wonders of the World.",
    ],
  },
  {
    id: 18,
    name: "Dolphin",
    category: "animal",
    image: dolphin,
    facts: [
      "Dolphins are very smart and friendly animals.",
      "They talk to each other with clicks and whistles.",
      "Dolphins breathe air through a hole on their head!",
    ],
  },
  {
    id: 19,
    name: "Sun",
    category: "space",
    image: sun,
    facts: [
      "The Sun is a giant ball of hot gas.",
      "Sunlight takes 8 minutes to reach Earth.",
      "The Sun gives us light and warmth.",
    ],
  },
  {
    id: 20,
    name: "Police Officer",
    category: "profession",
    image: police,
    facts: [
      "Police officers keep us safe and help in emergencies.",
      "They wear uniforms and badges.",
      "You can call them by dialing emergency numbers.",
    ],
  },
  {
    id: 21,
    name: "Gateway of India",
    category: "monument",
    image: u("photo-1567157577867-05ccb1388e66"),
    facts: [
      "The Gateway of India stands by the sea in Mumbai.",
      "It was built in 1924 to welcome King George V.",
      "It is 26 meters tall and made of yellow stone.",
    ],
  },
  {
    id: 22,
    name: "Penguin",
    category: "animal",
    image: penguin,
    facts: [
      "Penguins cannot fly but they are great swimmers!",
      "They live in the cold Antarctic.",
      "Penguins waddle on two feet like us.",
    ],
  },
  {
    id: 23,
    name: "Ocean",
    category: "nature",
    image: ocean,
    facts: [
      "Oceans cover most of our planet.",
      "The deepest ocean is the Pacific Ocean.",
      "Millions of sea creatures live in the oceans.",
    ],
  },
  {
    id: 24,
    name: "Rocket",
    category: "vehicle",
    image: rocket,
    facts: [
      "Rockets carry astronauts and satellites into space.",
      "They must travel very fast to leave Earth.",
      "Rockets burn special fuel to fly up.",
    ],
  },
  {
    id: 25,
    name: "Statue of Unity",
    category: "monument",
    image: u("photo-1588416936097-41850ab3d86d"),
    facts: [
      "The Statue of Unity is the tallest statue in the world.",
      "It is 182 meters tall and stands in Gujarat, India.",
      "It honors Sardar Vallabhbhai Patel.",
    ],
  },
  {
    id: 26,
    name: "Giraffe",
    category: "animal",
    image: giraffe,
    facts: [
      "Giraffes are the tallest animals on Earth.",
      "Their long necks help them reach tall tree leaves.",
      "Each giraffe has a unique spot pattern.",
    ],
  },
  {
    id: 27,
    name: "Volcano",
    category: "nature",
    image: volcano,
    facts: [
      "Volcanoes are mountains that can erupt with hot lava.",
      "Lava is melted rock from deep inside the Earth.",
      "Some islands are made by volcanoes!",
    ],
  },
  {
    id: 28,
    name: "Farmer",
    category: "profession",
    image: farmer,
    facts: [
      "Farmers grow the food we eat every day.",
      "They take care of crops and animals.",
      "Farms have tractors to help with work.",
    ],
  },
  {
    id: 29,
    name: "Pyramids of Giza",
    category: "monument",
    image: u("photo-1503177119275-0aa32b3a9368"),
    facts: [
      "The Pyramids of Giza are in Egypt and over 4,500 years old.",
      "They were built as tombs for Egyptian pharaohs.",
      "The Great Pyramid is made of 2.3 million stone blocks!",
    ],
  },
  {
    id: 30,
    name: "Owl",
    category: "animal",
    image: owl,
    facts: [
      "Owls can turn their heads almost all the way around!",
      "They hunt at night and can see very well in the dark.",
      "Owls have very soft feathers for silent flying.",
    ],
  },
  {
    id: 31,
    name: "Mountain",
    category: "nature",
    image: mountain,
    facts: [
      "Mount Everest is the tallest mountain in the world.",
      "Mountains take millions of years to form.",
      "Snow stays on tall mountain tops all year.",
    ],
  },
  {
    id: 32,
    name: "Ship",
    category: "vehicle",
    image: ship,
    facts: [
      "Ships travel across oceans carrying people and goods.",
      "The biggest ships can be over 400 meters long!",
      "Ships have giant anchors to stay still in water.",
    ],
  },
  {
    id: 33,
    name: "Leaning Tower of Pisa",
    category: "monument",
    image: u("photo-1543429776-2782fc8e1acd"),
    facts: [
      "The Leaning Tower of Pisa is in Italy and famous for tilting!",
      "It took almost 200 years to build.",
      "It leans because the ground beneath it is soft.",
    ],
  },
  {
    id: 34,
    name: "Bicycle",
    category: "vehicle",
    image: bicycle,
    facts: [
      "Bicycles have two wheels and use pedals to move.",
      "Riding a bike is great exercise!",
      "The first bicycle was invented over 200 years ago.",
    ],
  },
  {
    id: 35,
    name: "Teacher",
    category: "profession",
    image: teacher,
    facts: [
      "Teachers help us learn new things every day.",
      "There are teachers for math, science, art, and more.",
      "World Teachers' Day is celebrated on October 5.",
    ],
  },
  {
    id: 36,
    name: "Sydney Opera House",
    category: "monument",
    image: u("photo-1506973035872-a4ec16b8e8d9"),
    facts: [
      "The Sydney Opera House is in Australia.",
      "Its roof looks like giant white sails!",
      "It hosts over 1,500 shows every year.",
    ],
  },
  {
    id: 37,
    name: "Globe",
    category: "object",
    image: globe,
    facts: [
      "A globe is a small model of the Earth.",
      "It shows all the countries and oceans.",
      "Globes help us learn geography.",
    ],
  },
  {
    id: 38,
    name: "Chef",
    category: "profession",
    image: chef,
    facts: [
      "Chefs cook delicious food in restaurants.",
      "They wear tall white hats called toques.",
      "Great chefs travel the world to learn new recipes.",
    ],
  },
  {
    id: 39,
    name: "Computer",
    category: "object",
    image: computer,
    facts: [
      "Computers help us learn, play, and work.",
      "The first computers were as big as a room!",
      "Computers use a brain called a CPU.",
    ],
  },
  {
    id: 40,
    name: "Firefighter",
    category: "profession",
    image: firefighter,
    facts: [
      "Firefighters bravely put out fires.",
      "They wear special suits that protect from heat.",
      "They also rescue people and animals.",
    ],
  },
];

export const CATEGORY_ICON: Record<Category, string> = {
  monument: "🏛️",
  animal: "🦁",
  nature: "🌳",
  vehicle: "✈️",
  profession: "👨‍⚕️",
  space: "🚀",
  object: "💡",
};

export const TOTAL_LEVELS = LEVELS.length;
export const getLevel = (id: number) => LEVELS.find((l) => l.id === id);
