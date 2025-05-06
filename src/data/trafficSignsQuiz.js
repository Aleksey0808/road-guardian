const trafficSignsQuiz = [
  {
    id: 1,
    question: "What does a red octagon sign mean?",
    options: ["Go faster", "Stop", "Park here"],
    correctAnswer: "Stop",
    image: require('../../assets/trafficSigns/1/1.png')
  },
  {
    id: 2,
    question: "What does a yellow triangle with a deer mean?",
    options: ["Deer live here", "Animal crossing", "No animals allowed"],
    correctAnswer: "Animal crossing",
    image: require('../../assets/trafficSigns/4/7.png')
  },
  {
    id: 3,
    question: "Which sign tells you not to enter?",
    options: ["Green circle", "Red circle with white dash", "Blue square"],
    correctAnswer: "Red circle with white dash",
    image: require('../../assets/trafficSigns/1/6.png')
  },
  {
    id: 4,
    question: "What shape is a stop sign?",
    options: ["Circle", "Triangle", "Octagon"],
    correctAnswer: "Octagon",
    image: require('../../assets/trafficSigns/1/1.png')
  },
  {
    id: 5,
    question: "What color is a pedestrian crossing sign?",
    options: ["Red", "Blue or yellow", "Orange"],
    correctAnswer: "Blue or yellow",
    image: require('../../assets/trafficSigns/1/3.png')
  },
  {
    id: 6,
    question: "What do traffic lights help us do?",
    options: ["Dance", "Paint", "Move safely"],
    correctAnswer: "Move safely",
    image: require('../../assets/trafficSigns/1/10.png')
  },
  {
    id: 7,
    question: "What sign warns about children nearby?",
    options: ["School Zone", "Hospital", "Stop"],
    correctAnswer: "School Zone",
    image: require('../../assets/trafficSigns/4/3.png')
  },
  {
    id: 8,
    question: "What should you do at a Yield sign?",
    options: ["Stop and wait forever", "Slow down and look", "Honk"],
    correctAnswer: "Slow down and look",
    image: require('../../assets/trafficSigns/1/2.png')
  },
  {
    id: 9,
    question: "What does a round blue sign with a bike mean?",
    options: ["No bikes", "Bike zone", "Beep for bikes"],
    correctAnswer: "Bike zone",
    image: require('../../assets/trafficSigns/2/1.png')
  },
  {
    id: 10,
    question: "What does a red circle with a line across mean?",
    options: ["Everything allowed", "Something is not allowed", "Stop here"],
    correctAnswer: "Something is not allowed",
    image: require('../../assets/trafficSigns/1/4.png')
  }
];

const pedestrianRulesQuiz = [
  {
    id: 11,
    question: "Where should you walk on the road?",
    options: ["In the middle", "On the sidewalk", "On the grass"],
    correctAnswer: "On the sidewalk",
    image: null
  },
  {
    id: 12,
    question: "What should you use to cross the street?",
    options: ["Zebra crossing", "A trampoline", "A car"],
    correctAnswer: "Zebra crossing",
    image: null // Добавь путь, если есть изображение
  },
  {
    id: 13,
    question: "What does a green pedestrian light mean?",
    options: ["Run", "Walk", "Sit"],
    correctAnswer: "Walk",
    image: null // Добавь путь, если есть изображение
  },
  {
    id: 14,
    question: "What do you do when the light is red?",
    options: ["Cross quickly", "Wait", "Dance"],
    correctAnswer: "Wait",
    image: null // Добавь путь, если есть изображение
  },
  {
    id: 15,
    question: "When crossing, you should always look:",
    options: ["Up", "Down", "Left, right, then left again"],
    correctAnswer: "Left, right, then left again",
    image: null // Добавь путь, если есть изображение
  },
  {
    id: 16,
    question: "Who should cross the road first?",
    options: ["Bikes", "Trucks", "Pedestrians with the signal"],
    correctAnswer: "Pedestrians with the signal",
    image: null // Добавь путь, если есть изображение
  },
  {
    id: 17,
    question: "Is it okay to run across the road?",
    options: ["Yes", "No"],
    correctAnswer: "No",
    image: null // Добавь путь, если есть изображение
  },
  {
    id: 18,
    question: "What should you never use while crossing?",
    options: ["Toy", "Phone or headphones", "Backpack"],
    correctAnswer: "Phone or headphones",
    image: null // Добавь путь, если есть изображение
  },
  {
    id: 19,
    question: "When crossing near a school, you should:",
    options: ["Be extra careful", "Jump", "Close your eyes"],
    correctAnswer: "Be extra careful",
    image: null // Добавь путь, если есть изображение
  },
  {
    id: 20,
    question: "What should you do if there is no crosswalk?",
    options: ["Cross anywhere", "Find a safe corner and check both ways", "Ask someone to stop traffic"],
    correctAnswer: "Find a safe corner and check both ways",
    image: null // Добавь путь, если есть изображение
  }
];

const cyclistSafetyQuiz = [
  {
    id: 21,
    question: "What should you always wear when biking?",
    options: ["Scarf", "Helmet", "Sunglasses"],
    correctAnswer: "Helmet",
    image: null // Добавь путь, если есть изображение
  },
  {
    id: 22,
    question: "What helps others see you?",
    options: ["Hiding in trees", "Wearing bright clothes", "Painting your bike"],
    correctAnswer: "Wearing bright clothes",
    image: null // Добавь путь, если есть изображение
  },
  {
    id: 23,
    question: "What do you do at a red light?",
    options: ["Go faster", "Stop", "Wave"],
    correctAnswer: "Stop",
    image: null // Добавь путь, если есть изображение
  },
  {
    id: 24,
    question: "Which hand signal means turning left?",
    options: ["Right hand out", "Left hand out", "Both hands up"],
    correctAnswer: "Left hand out",
    image: null // Добавь путь, если есть изображение
  },
  {
    id: 25,
    question: "Where should you ride your bike?",
    options: ["On the sidewalk", "On the road or bike lane", "In the park"],
    correctAnswer: "On the road or bike lane",
    image: null // Добавь путь, если есть изображение
  },
  {
    id: 26,
    question: "Can you ride with no hands?",
    options: ["Yes", "No"],
    correctAnswer: "No",
    image: null // Добавь путь, если есть изображение
  },
  {
    id: 27,
    question: "Why should you check your bike before riding?",
    options: ["To make it shiny", "To make sure it’s safe", "For fun"],
    correctAnswer: "To make sure it’s safe",
    image: null // Добавь путь, если есть изображение
  },
  {
    id: 28,
    question: "What does a bell help with?",
    options: ["Music", "Alerting others", "Tricks"],
    correctAnswer: "Alerting others",
    image: null // Добавь путь, если есть изображение
  },
  {
    id: 29,
    question: "When riding at night, what should your bike have?",
    options: ["Glow paint", "Lights and reflectors", "Streamers"],
    correctAnswer: "Lights and reflectors",
    image: null // Добавь путь, если есть изображение
  },
  {
    id: 30,
    question: "What should you do at stop signs?",
    options: ["Stop and look", "Ring your bell", "Close your eyes"],
    correctAnswer: "Stop and look",
    image: null // Добавь путь, если есть изображение
  }
];

const driverEtiquetteQuiz = [
  {
    id: 31,
    question: "What must you always wear in the car?",
    options: ["Hat", "Seatbelt", "Gloves"],
    correctAnswer: "Seatbelt",
    image: null // Добавь путь, если есть изображение
  },
  {
    id: 32,
    question: "Should you use your phone while driving?",
    options: ["Yes", "No"],
    correctAnswer: "No",
    image: null // Добавь путь, если есть изображение
  },
  {
    id: 33,
    question: "What do you do when someone wants to cross?",
    options: ["Speed up", "Stop and let them go", "Honk"],
    correctAnswer: "Stop and let them go",
    image: null // Добавь путь, если есть изображение
  },
  {
    id: 34,
    question: "Should you honk a lot for fun?",
    options: ["Yes", "No"],
    correctAnswer: "No",
    image: null // Добавь путь, если есть изображение
  },
  {
    id: 35,
    question: "What should you do at a yellow light?",
    options: ["Speed up", "Slow down", "Dance"],
    correctAnswer: "Slow down",
    image: null // Добавь путь, если есть изображение
  },
  {
    id: 36,
    question: "How do you show you're turning?",
    options: ["Wink", "Use turn signals", "Shout"],
    correctAnswer: "Use turn signals",
    image: null // Добавь путь, если есть изображение
  },
  {
    id: 37,
    question: "What’s polite when someone lets you go first?",
    options: ["Wave or smile", "Honk loudly", "Drive faster"],
    correctAnswer: "Wave or smile",
    image: null // Добавь путь, если есть изображение
  },
  {
    id: 38,
    question: "Should you drive when tired?",
    options: ["No", "Yes"],
    correctAnswer: "No",
    image: null // Добавь путь, если есть изображение
  },
  {
    id: 39,
    question: "Where should your eyes be?",
    options: ["On the road", "On your phone", "In the mirror"],
    correctAnswer: "On the road",
    image: null // Добавь путь, если есть изображение
  },
  {
    id: 40,
    question: "Is it okay to shout at other drivers?",
    options: ["No", "Yes"],
    correctAnswer: "No",
    image: null // Добавь путь, если есть изображение
  }
];

export { trafficSignsQuiz, pedestrianRulesQuiz, cyclistSafetyQuiz, driverEtiquetteQuiz } ;