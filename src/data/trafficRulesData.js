 const trafficRulesData = [
  {
    id: 1,
    category: "Traffic Signs",
    img: require('../../assets/rules/traffic.png'),
    subcategories: [
      {
        id: 1,
        title: "Basic Traffic Signs",
        text: [
          { rule: "Stop – Come to a full stop before continuing.", img: require('../../assets/trafficSigns/1/1.png') },
          { rule: "Yield – Let others go first.", img: require('../../assets/trafficSigns/1/2.png') },
          { rule: "Pedestrian Crossing – Watch for people crossing the street.", img: require('../../assets/trafficSigns/1/3.png') },
          { rule: "No Entry – You can’t go this way.", img: require('../../assets/trafficSigns/1/4.png') },
          { rule: "Speed Limit – This is the fastest you can go.", img: require('../../assets/trafficSigns/1/5.png') },
          { rule: "Crosswalk – People walk across the road here.", img: require('../../assets/trafficSigns/1/6.png') },
          { rule: "Turn Left – You can only turn left.", img: require('../../assets/trafficSigns/1/7.png') },
          { rule: "Turn Right – You can only turn right.", img: require('../../assets/trafficSigns/1/8.png') },
          { rule: "School Zone – Drive carefully near schools.", img: require('../../assets/trafficSigns/1/9.png') },
          { rule: "Traffic Lights – Red = Stop, Green = Go, Yellow = Slow.", img: require('../../assets/trafficSigns/1/10.png') }
        ]
      },
      {
        id: 2,
        title: "Additional Traffic Signs",
        text: [
          { rule: "No Bicycles – Bicycles are not allowed here.", img: require('../../assets/trafficSigns/2/1.png') },
          { rule: "Bicycle Lane – This lane is just for bikes.", img: require('../../assets/trafficSigns/2/2.png') },
          { rule: "Children Crossing – Kids may be crossing the road.", img: require('../../assets/trafficSigns/2/3.png') },
          { rule: "Dangerous Curve Ahead – A big bend in the road is coming.", img: require('../../assets/trafficSigns/2/4.png') },
          { rule: "Bus Stop – Place where buses pick up and drop off.", img: require('../../assets/trafficSigns/2/5.png') },
          { rule: "Height Limit – If your car is tall, don’t go here.", img: require('../../assets/trafficSigns/2/6.png') },
          { rule: "Speed Bump – Slow down for a bump in the road.", img: require('../../assets/trafficSigns/2/7.png') },
          { rule: "Tunnel Ahead – You’ll drive through a tunnel.", img: require('../../assets/trafficSigns/2/8.png') },
          { rule: "Camera Zone – Speed is being watched by cameras.", img: require('../../assets/trafficSigns/2/9.png') },
          { rule: "Watch for Trains – A train might cross up ahead.", img: require('../../assets/trafficSigns/2/10.png') }
        ]
      },
      {
        id: 3,
        title: "More Traffic Signs",
        text: [
          { rule: "No U-Turn – Turning around here is not allowed.", img: require('../../assets/trafficSigns/3/1.png') },
          { rule: "No Overtaking – You cannot pass other vehicles.", img: require('../../assets/trafficSigns/3/2.png') },
          { rule: "No Honking – This is a quiet zone.", img: require('../../assets/trafficSigns/3/3.png') },
          { rule: "No turn left – You’re not allowed to turn left at this point. You need to go straight or turn right instead!", img: require('../../assets/trafficSigns/3/4.png') },
          { rule: "Weight Limit – Heavy vehicles cannot pass here.", img: require('../../assets/trafficSigns/3/5.png') },
          { rule: "No Parking – You are not allowed to leave your car here. Find another place where parking is okay!", img: require('../../assets/trafficSigns/3/6.png') },
          { rule: "No Pedestrians – Walking is not allowed here.", img: require('../../assets/trafficSigns/3/7.png') },
          { rule: "No Bicycles – Bicycles are not allowed.", img: require('../../assets/trafficSigns/3/8.png') },
          { rule: "Minimum Speed – Drive at least this fast.", img: require('../../assets/trafficSigns/3/9.png') },
          { rule: "End of All Restrictions – All prior limits are canceled.", img: require('../../assets/trafficSigns/3/10.png') }
        ]
      },
      {
        id: 4,
        title: "General Warning Signs",
        text: [
          { rule: "Slippery Road – Slow down to avoid skidding.", img: require('../../assets/trafficSigns/4/1.png') },
          { rule: "Sharp Curve Ahead – Be ready to turn.", img: require('../../assets/trafficSigns/4/2.png') },
          { rule: "Children Crossing – Kids may be near — drive carefully.", img: require('../../assets/trafficSigns/4/3.png') },
          { rule: "Steep Hill – Drive slowly uphill/downhill.", img: require('../../assets/trafficSigns/4/4.png') },
          { rule: "Falling Rocks – Watch out for rocks on the road.", img: require('../../assets/trafficSigns/4/5.png') },
          { rule: "Traffic Signal Ahead – Light signals are coming soon.", img: require('../../assets/trafficSigns/4/6.png') },
          { rule: "Animal Crossing – Animals may cross the road.", img: require('../../assets/trafficSigns/4/7.png') },
          { rule: "Road Work Ahead – Workers are repairing the road.", img: require('../../assets/trafficSigns/4/8.png') },
          { rule: "Merging Lanes – Two roads are joining together.", img: require('../../assets/trafficSigns/4/9.png') },
          { rule: "Railroad Crossing – Be careful, a train might pass.", img: require('../../assets/trafficSigns/4/10.png') }
        ]
      }
    ]
  },
  {
    id: 2,
    category: "Pedestrian Rules",
    img: require('../../assets/rules/pedestrian.png'),
    subcategories: [
      {
        id: 1,
        title: "Classic Safety Rules",
        text: [
          "Use sidewalks — never walk on the road.",
          "Cross only at crosswalks or traffic lights.",
          "Look both ways before crossing — left, right, left.",
          "Always wait for the green signal to walk.",
          "Don’t run across the street.",
          "Hold hands with an adult near traffic.",
          "Walk — don’t play — near the road.",
          "Make sure drivers see you before crossing.",
          "Wear bright clothes so cars can see you.",
          "Never cross from between parked cars."
        ]
      },
      {
        id: 2,
        title: "Friendly Everyday Advice",
        text: [
          "Stay on the sidewalk or path.",
          "Use zebra crossings when you can.",
          "Stop at the curb and look both ways.",
          "Cross when the walking person sign is green.",
          "Don’t rush — walk safely.",
          "Keep your eyes up — no phones while crossing!",
          "Listen for cars, bikes, and horns.",
          "At night, wear something bright or shiny.",
          "Avoid crossing in front of buses or trucks.",
          "Always check that the road is clear."
        ]
      },
      {
        id: 3,
        title: "Game-Ready Style for Kids",
        text: [
          "Walk smart — stay off the road.",
          "Cross only where it’s safe and marked.",
          "Stop, look, and listen before you step!",
          "Wait for the green light or crossing guard.",
          "Hold a grown-up’s hand when you’re little.",
          "Don’t use your phone when crossing.",
          "Be alert — no running or jumping into the street.",
          "Be seen! Bright clothes help at night.",
          "Make eye contact with drivers before crossing.",
          "Never play near traffic — roads are not for games!"
        ]
      }
    ]
  },
  {
    id: 3,
    category: "Cyclist Safety",
    img: require('../../assets/rules/cyclist.png'),
    subcategories: [
      {
        id: 1,
        title: "Core Bicycle Safety Rules",
        text: [
          "Always wear a helmet – It protects your head.",
          "Check your brakes before riding – Make sure you can stop safely.",
          "Use bike lanes when available – They’re made just for cyclists.",
          "Stop at red lights and stop signs – Bikes follow the same rules as cars.",
          "Look both ways before crossing – Watch for cars and people.",
          "Use hand signals – Let others know when you’re turning.",
          "Wear bright clothes – Help drivers see you, even in the dark.",
          "Ride on the right side of the road – Go in the same direction as traffic.",
          "Don’t wear headphones – Stay alert and listen to what’s around you.",
          "Keep both hands on the handlebars – Stay balanced and in control."
        ]
      },
      {
        id: 2,
        title: "Fun & Friendly Rules for Young Cyclists",
        text: [
          "Buckle your helmet before you ride!",
          "Check your tires — they should be full of air.",
          "Ride where it’s safe — not in the middle of the road.",
          "Be polite — share the path with walkers.",
          "Use your bell if someone’s in front of you.",
          "Cross roads by walking your bike across.",
          "Don’t ride too fast near people or pets.",
          "Watch out for driveways and parked cars.",
          "Stop for school buses and at crosswalks.",
          "Always ask an adult before going on new roads."
        ]
      },
      {
        id: 3,
        title: "Smart & Safe Rules for City Riders",
        text: [
          "Ride with traffic, not against it.",
          "Obey all traffic signs and lights.",
          "Use a white front light at night.",
          "Add a red rear light or reflector.",
          "Never swerve between parked cars.",
          "Watch for car doors opening.",
          "Use both brakes to stop smoothly.",
          "Slow down on wet or slippery roads.",
          "Keep your bike clean and well-oiled.",
          "Practice your turns in a safe area first."
        ]
      }
    ]
  },
  {
    id: 4,
    category: "Driver Etiquette",
    img: require('../../assets/rules/driver.png'),
    subcategories: [
      {
        id: 1,
        title: "Friendly Driver Etiquette",
        text: [
          "Wave to say thank you – Be polite to other drivers and pedestrians.",
          "Use your turn signals – Let everyone know where you’re going.",
          "Don’t honk too much – Use the horn only when needed.",
          "Let others merge – Share the road and be kind.",
          "Stop fully at stop signs – Even if the road looks clear.",
          "Slow down in neighborhoods – Kids or animals might be nearby.",
          "Keep a safe distance – Don’t drive too close to the car in front.",
          "Be patient in traffic – Getting angry doesn’t help.",
          "Yield to pedestrians – Let people walk safely across.",
          "Say sorry with a wave – Made a mistake? A wave helps!"
        ]
      },
      {
        id: 2,
        title: "Respectful Road Behavior",
        text: [
          "Follow the speed limit – Not too fast, not too slow.",
          "Use your mirrors often – Know what’s happening around you.",
          "Let emergency vehicles pass – Pull over safely.",
          "Don’t block intersections – Leave space even in traffic.",
          "Turn down loud music – Stay focused and respectful.",
          "Use roundabouts correctly – Give way and signal when exiting.",
          "Help other drivers when you can – Kindness makes roads safer.",
          "Keep your car clean – It shows you care.",
          "Wait your turn at 4-way stops – Be fair.",
          "Don’t flash lights aggressively – Use signals calmly."
        ]
      },
      {
        id: 3,
        title: "Smart & Safe Driving Habits",
        text: [
          "Put your phone away – Focus on driving, not texting.",
          "Buckle your seatbelt – Always, even for short trips.",
          "Check blind spots before changing lanes – Stay alert.",
          "Be extra careful near schools – Watch for kids and buses.",
          "Use headlights in low light – Help others see you.",
          "Don’t tailgate – Leave space in case of sudden stops.",
          "Park properly – Don’t take up two spots!",
          "Keep calm in bad weather – Drive slow and steady.",
          "Respect cyclists and pedestrians – Give them space.",
          "Turn off your high beams near others – Be considerate."
        ]
      }
    ]
  }
];

export default trafficRulesData;