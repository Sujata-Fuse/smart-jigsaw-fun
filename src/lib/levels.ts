export type Category = "monument" | "animal" | "nature" | "vehicle" | "profession" | "space" | "object";

export interface Level {
  id: number;
  name: string;
  category: Category;
  image: string;
  facts: string[];
}

// Monuments use real Unsplash photos. Other categories use bright, simple
// Unsplash imagery that works well as jigsaw puzzles for kids.
const u = (id: string, w = 800) => `https://images.unsplash.com/${id}?w=${w}&h=${w}&fit=crop&auto=format&q=80`;

export const LEVELS: Level[] = [
  { id: 1, name: "Taj Mahal", category: "monument", image: u("photo-1564507592333-c60657eea523"),
    facts: ["The Taj Mahal is made of white marble and is one of the Seven Wonders of the World.", "It was built by Emperor Shah Jahan in memory of his wife Mumtaz Mahal.", "It took around 20,000 workers and 22 years to complete."] },
  { id: 2, name: "Lion", category: "animal", image: u("photo-1546182990-dffeafbe841d"),
    facts: ["Lions are called the King of the Jungle.", "A lion's roar can be heard from 8 km away!", "Lions live in groups called prides."] },
  { id: 3, name: "Earth", category: "space", image: u("photo-1614730321146-b6fa6a46bcb4"),
    facts: ["Earth is the only planet known to have life.", "About 71% of Earth's surface is covered with water.", "Earth takes 365 days to travel around the Sun."] },
  { id: 4, name: "Airplane", category: "vehicle", image: u("photo-1436491865332-7a61a109cc05"),
    facts: ["Airplanes can fly higher than the clouds.", "The Wright Brothers built the first airplane in 1903.", "Some planes can carry over 800 people!"] },
  { id: 5, name: "Red Fort", category: "monument", image: u("photo-1585136917778-ed0fdaff4d11"),
    facts: ["The Red Fort is made of red sandstone and is in Delhi, India.", "India's Prime Minister hoists the flag here every Independence Day.", "It was built by Emperor Shah Jahan in 1648."] },
  { id: 6, name: "Elephant", category: "animal", image: u("photo-1505666287802-931dc83948e9"),
    facts: ["Elephants are the largest land animals on Earth.", "They use their trunks to drink water and pick up food.", "Elephants have an amazing memory!"] },
  { id: 7, name: "Rainbow", category: "nature", image: u("photo-1444703686981-a3abbc4d4fe3"),
    facts: ["Rainbows have 7 colors: Red, Orange, Yellow, Green, Blue, Indigo, Violet.", "Rainbows form when sunlight passes through raindrops.", "You can never reach the end of a rainbow!"] },
  { id: 8, name: "Doctor", category: "profession", image: u("photo-1612349317150-e413f6a5b16d"),
    facts: ["Doctors help us stay healthy and treat us when we're sick.", "They use a stethoscope to listen to our heartbeat.", "Doctors study for many years to learn their job."] },
  { id: 9, name: "Eiffel Tower", category: "monument", image: u("photo-1511739001486-6bfe10ce785f"),
    facts: ["The Eiffel Tower is in Paris, France.", "It is 330 meters tall, about as tall as an 81-story building.", "It was built in 1889 and has over 18,000 iron pieces."] },
  { id: 10, name: "Tiger", category: "animal", image: u("photo-1561731216-c3a4d99437d5"),
    facts: ["Tigers are the largest wild cats in the world.", "Every tiger has unique stripes, like our fingerprints.", "Tigers are great swimmers and love water!"] },
  { id: 11, name: "Moon", category: "space", image: u("photo-1532693322450-2cb5c511067d"),
    facts: ["The Moon is Earth's only natural satellite.", "Astronauts first walked on the Moon in 1969.", "The Moon has no air or water."] },
  { id: 12, name: "Train", category: "vehicle", image: u("photo-1474487548417-781cb71495f3"),
    facts: ["Trains run on tracks called rails.", "The fastest trains can travel over 400 km/h!", "Trains can carry hundreds of people at once."] },
  { id: 13, name: "India Gate", category: "monument", image: u("photo-1597040663342-c1fb3ed40a31"),
    facts: ["India Gate is a war memorial in New Delhi, India.", "It is 42 meters tall and honors brave soldiers.", "It was designed by Sir Edwin Lutyens."] },
  { id: 14, name: "Panda", category: "animal", image: u("photo-1566489564261-9bc89fe7e0f4"),
    facts: ["Pandas eat bamboo almost all day long.", "Baby pandas are pink when they are born!", "Pandas live in the mountains of China."] },
  { id: 15, name: "Tree", category: "nature", image: u("photo-1441974231531-c6227db76b6e"),
    facts: ["Trees give us oxygen to breathe.", "Some trees can live for thousands of years!", "Trees are home to many birds and animals."] },
  { id: 16, name: "Fire Truck", category: "vehicle", image: u("photo-1599689019338-72035cc8d39b"),
    facts: ["Fire trucks help put out fires and save people.", "They have long ladders to reach tall buildings.", "Their sirens warn people to make way."] },
  { id: 17, name: "Great Wall of China", category: "monument", image: u("photo-1508804185872-d7badad00f7d"),
    facts: ["The Great Wall of China is over 21,000 km long!", "It was built more than 2,000 years ago.", "It is one of the Seven Wonders of the World."] },
  { id: 18, name: "Dolphin", category: "animal", image: u("photo-1607153333879-c174d265f1d2"),
    facts: ["Dolphins are very smart and friendly animals.", "They talk to each other with clicks and whistles.", "Dolphins breathe air through a hole on their head!"] },
  { id: 19, name: "Sun", category: "space", image: u("photo-1532601224476-15c79f2f7a51"),
    facts: ["The Sun is a giant ball of hot gas.", "Sunlight takes 8 minutes to reach Earth.", "The Sun gives us light and warmth."] },
  { id: 20, name: "Police Officer", category: "profession", image: u("photo-1453873531674-2151bcd01707"),
    facts: ["Police officers keep us safe and help in emergencies.", "They wear uniforms and badges.", "You can call them by dialing emergency numbers."] },
  { id: 21, name: "Gateway of India", category: "monument", image: u("photo-1567157577867-05ccb1388e66"),
    facts: ["The Gateway of India stands by the sea in Mumbai.", "It was built in 1924 to welcome King George V.", "It is 26 meters tall and made of yellow stone."] },
  { id: 22, name: "Penguin", category: "animal", image: u("photo-1551986782-d0169b3f8fa7"),
    facts: ["Penguins cannot fly but they are great swimmers!", "They live in the cold Antarctic.", "Penguins waddle on two feet like us."] },
  { id: 23, name: "Ocean", category: "nature", image: u("photo-1505142468610-359e7d316be0"),
    facts: ["Oceans cover most of our planet.", "The deepest ocean is the Pacific Ocean.", "Millions of sea creatures live in the oceans."] },
  { id: 24, name: "Rocket", category: "vehicle", image: u("photo-1457364887197-9150188c107b"),
    facts: ["Rockets carry astronauts and satellites into space.", "They must travel very fast to leave Earth.", "Rockets burn special fuel to fly up."] },
  { id: 25, name: "Statue of Unity", category: "monument", image: u("photo-1588416936097-41850ab3d86d"),
    facts: ["The Statue of Unity is the tallest statue in the world.", "It is 182 meters tall and stands in Gujarat, India.", "It honors Sardar Vallabhbhai Patel."] },
  { id: 26, name: "Giraffe", category: "animal", image: u("photo-1547721064-da6cfb341d50"),
    facts: ["Giraffes are the tallest animals on Earth.", "Their long necks help them reach tall tree leaves.", "Each giraffe has a unique spot pattern."] },
  { id: 27, name: "Volcano", category: "nature", image: u("photo-1462332420958-a05d1e002413"),
    facts: ["Volcanoes are mountains that can erupt with hot lava.", "Lava is melted rock from deep inside the Earth.", "Some islands are made by volcanoes!"] },
  { id: 28, name: "Farmer", category: "profession", image: u("photo-1592982537447-7440770faae9"),
    facts: ["Farmers grow the food we eat every day.", "They take care of crops and animals.", "Farms have tractors to help with work."] },
  { id: 29, name: "Pyramids of Giza", category: "monument", image: u("photo-1503177119275-0aa32b3a9368"),
    facts: ["The Pyramids of Giza are in Egypt and over 4,500 years old.", "They were built as tombs for Egyptian pharaohs.", "The Great Pyramid is made of 2.3 million stone blocks!"] },
  { id: 30, name: "Owl", category: "animal", image: u("photo-1543549790-8b5f4a028cfb"),
    facts: ["Owls can turn their heads almost all the way around!", "They hunt at night and can see very well in the dark.", "Owls have very soft feathers for silent flying."] },
  { id: 31, name: "Mountain", category: "nature", image: u("photo-1464822759023-fed622ff2c3b"),
    facts: ["Mount Everest is the tallest mountain in the world.", "Mountains take millions of years to form.", "Snow stays on tall mountain tops all year."] },
  { id: 32, name: "Ship", category: "vehicle", image: u("photo-1494412574643-ff11b0a5c1c3"),
    facts: ["Ships travel across oceans carrying people and goods.", "The biggest ships can be over 400 meters long!", "Ships have giant anchors to stay still in water."] },
  { id: 33, name: "Leaning Tower of Pisa", category: "monument", image: u("photo-1543429776-2782fc8e1acd"),
    facts: ["The Leaning Tower of Pisa is in Italy and famous for tilting!", "It took almost 200 years to build.", "It leans because the ground beneath it is soft."] },
  { id: 34, name: "Bicycle", category: "vehicle", image: u("photo-1485965120184-e220f721d03e"),
    facts: ["Bicycles have two wheels and use pedals to move.", "Riding a bike is great exercise!", "The first bicycle was invented over 200 years ago."] },
  { id: 35, name: "Teacher", category: "profession", image: u("photo-1544717297-fa95b6ee9643"),
    facts: ["Teachers help us learn new things every day.", "There are teachers for math, science, art, and more.", "World Teachers' Day is celebrated on October 5."] },
  { id: 36, name: "Sydney Opera House", category: "monument", image: u("photo-1506973035872-a4ec16b8e8d9"),
    facts: ["The Sydney Opera House is in Australia.", "Its roof looks like giant white sails!", "It hosts over 1,500 shows every year."] },
  { id: 37, name: "Globe", category: "object", image: u("photo-1614730321146-b6fa6a46bcb4"),
    facts: ["A globe is a small model of the Earth.", "It shows all the countries and oceans.", "Globes help us learn geography."] },
  { id: 38, name: "Chef", category: "profession", image: u("photo-1577219491135-ce391730fb2c"),
    facts: ["Chefs cook delicious food in restaurants.", "They wear tall white hats called toques.", "Great chefs travel the world to learn new recipes."] },
  { id: 39, name: "Computer", category: "object", image: u("photo-1517336714731-489689fd1ca8"),
    facts: ["Computers help us learn, play, and work.", "The first computers were as big as a room!", "Computers use a brain called a CPU."] },
  { id: 40, name: "Firefighter", category: "profession", image: u("photo-1599058917765-a780eda07a3e"),
    facts: ["Firefighters bravely put out fires.", "They wear special suits that protect from heat.", "They also rescue people and animals."] },
];

export const CATEGORY_ICON: Record<Category, string> = {
  monument: "🏛️", animal: "🦁", nature: "🌳", vehicle: "✈️",
  profession: "👨‍⚕️", space: "🚀", object: "💡",
};

export const TOTAL_LEVELS = LEVELS.length;
export const getLevel = (id: number) => LEVELS.find(l => l.id === id);
