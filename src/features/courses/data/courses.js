const BASE = import.meta.env.BASE_URL;

const courses = [
  {
    id: "robotics-foundation",
    title: "Robotics Foundation",
    category: "Robotics",
    level: "Beginner",
    duration: "2 Months",
    chapters: 10,
    students: 0,
    progress: 0,
    status: "Available",
    price: 49,
    regularPrice: 49,
    launchLimit: 100,
    certificate: true,
    image: `${BASE}images/courses/robotics.jpg`,
    description:
      "Learn the fundamentals of robotics, electronics, sensors, actuators, and robot design through hands-on projects.",
    learningOutcomes: [
      "Understand the fundamentals of robotics",
      "Learn electronics and basic circuits",
      "Interface sensors and actuators",
      "Build mobile robot projects",
      "Develop problem-solving skills through robotics",
    ],
  },

  {
    id: "arduino-programming",
    title: "Arduino Programming",
    category: "Embedded",
    level: "Beginner",
    duration: "2 Months",
    chapters: 10,
    students: 0,
    progress: 0,
    status: "Available",
    price: 49,
    regularPrice: 49,
    launchLimit: 100,
    certificate: true,
    image: `${BASE}images/courses/arduino.jpg`,
    description:
      "Build real-world Arduino projects while learning Embedded C, GPIO, interrupts, PWM, serial communication, and sensors.",
    learningOutcomes: [
      "Write Arduino programs using Embedded C",
      "Control LEDs, motors and sensors",
      "Understand PWM and interrupts",
      "Use Serial Communication",
      "Build real-world Arduino projects",
    ],
  },

  {
    id: "raspberry-pi",
    title: "Raspberry Pi Development",
    category: "IoT",
    level: "Intermediate",
    duration: "2 Months",
    chapters: 10,
    students: 0,
    progress: 0,
    status: "Available",
    price: 49,
    regularPrice: 49,
    launchLimit: 100,
    certificate: true,
    image: `${BASE}images/courses/raspberrypi.jpg`,
    description:
      "Create Linux-based embedded and IoT applications using Raspberry Pi, Python, networking, and GPIO through hands-on projects.",
    learningOutcomes: [
      "Install and configure Raspberry Pi OS",
      "Program using Python",
      "Interface GPIO devices",
      "Build IoT applications",
      "Deploy Raspberry Pi based projects",
    ],
  },

  {
    id: "internet-of-things",
    title: "Internet of Things",
    category: "IoT",
    level: "Intermediate",
    duration: "3 Months",
    chapters: 10,
    students: 0,
    progress: 0,
    status: "Available",
    price: 49,
    regularPrice: 49,
    launchLimit: 100,
    certificate: true,
    image: `${BASE}images/courses/iot.jpg`,
    description:
      "Learn MQTT, cloud integration, ESP32, Wi-Fi, sensors, dashboards, and real-time IoT application development through hands-on projects.",
    learningOutcomes: [
      "Design secure end-to-end IoT architectures",
      "Program ESP32 devices and interface sensors",
      "Exchange data using HTTP, REST APIs and MQTT",
      "Connect devices to cloud databases and dashboards",
      "Build a reliable real-time IoT monitoring system",
    ],
  },

  {
    id: "embedded-systems",
    title: "Embedded Systems",
    category: "Embedded",
    level: "Intermediate",
    duration: "3 Months",
    chapters: 10,
    students: 0,
    progress: 0,
    status: "Available",
    price: 49,
    regularPrice: 49,
    launchLimit: 100,
    certificate: true,
    image: `${BASE}images/courses/embedded.jpg`,
    description:
      "Design reliable embedded applications using microcontrollers, Embedded C, peripherals, communication protocols, RTOS concepts, power management, and systematic debugging.",
    learningOutcomes: [
      "Master Embedded C programming",
      "Understand memory management",
      "Learn communication protocols",
      "Work with microcontrollers",
      "Debug embedded applications",
    ],
  },

  {
    id: "pcb-design-hardware-development",
    title: "PCB Design & Hardware Development",
    category: "Electronics",
    level: "Intermediate",
    duration: "2 Months",
    chapters: 10,
    students: 0,
    progress: 0,
    status: "Available",
    price: 49,
    regularPrice: 49,
    launchLimit: 100,
    certificate: true,
    image: `${BASE}images/courses/pcb.jpg`,
    description:
      "Learn PCB design, schematic creation, routing, prototyping, and hardware development.",
    learningOutcomes: [
      "Design professional electronic schematics",
      "Create single and multi-layer PCB layouts",
      "Understand PCB routing and DFM principles",
      "Build hardware prototypes and validate designs",
      "Prepare PCB files for manufacturing",
    ],
  },

  {
    id: "artificial-intelligence",
    title: "Artificial Intelligence",
    category: "AI",
    level: "Advanced",
    duration: "4 Months",
    chapters: 10,
    students: 0,
    progress: 0,
    status: "Available",
    price: 49,
    regularPrice: 49,
    launchLimit: 100,
    certificate: true,
    image: `${BASE}images/courses/ai.jpg`,
    description:
      "Explore AI fundamentals, machine learning, computer vision, robotics intelligence, and practical AI applications.",
    learningOutcomes: [
      "Understand AI fundamentals",
      "Learn Machine Learning concepts",
      "Explore Computer Vision",
      "Build AI-powered robotics projects",
      "Develop practical AI applications",
    ],
  },

  {
    id: "drone-technology",
    title: "Drone Technology",
    category: "Drone",
    level: "Intermediate",
    duration: "3 Months",
    chapters: 10,
    students: 0,
    progress: 0,
    status: "Available",
    price: 49,
    regularPrice: 49,
    launchLimit: 100,
    certificate: true,
    image: `${BASE}images/courses/drone.jpg`,
    description:
      "Understand drone hardware, flight controllers, telemetry, GPS navigation, autonomous flight, and drone programming.",
    learningOutcomes: [
      "Understand multirotor aerodynamics and drone hardware",
      "Configure flight controllers, ESCs, motors and radio systems",
      "Use telemetry, GPS and ground-control software",
      "Plan safe manual and autonomous flight missions",
      "Build, calibrate and test a complete quadcopter",
    ],
  },

  {
    id: "sensors-and-actuators",
    title: "Sensors & Actuators",
    category: "Electronics",
    level: "Beginner",
    duration: "1 Month",
    chapters: 10,
    students: 0,
    progress: 0,
    status: "Available",
    price: 49,
    regularPrice: 49,
    launchLimit: 100,
    certificate: true,
    image: `${BASE}images/courses/sensors.jpg`,
    description:
      "Learn how sensors, motors, relays, servos, and actuators interact with microcontrollers in robotics projects.",
    learningOutcomes: [
      "Understand different sensor types",
      "Control DC and Servo motors",
      "Interface relays and actuators",
      "Design automation circuits",
      "Build practical robotics projects",
    ],
  },

  {
    id: "physical-ai-humanoid-robotics",
    title: "Physical AI & Humanoid Robotics",
    category: "Robotics",
    level: "Advanced",
    duration: "4 Months",
    chapters: 10,
    students: 0,
    progress: 0,
    status: "Available",
    price: 49,
    regularPrice: 49,
    launchLimit: 100,
    certificate: true,
    image: `${BASE}images/courses/physical-ai-humanoid.jpg`,
    description:
      "Explore embodied intelligence, humanoid robot architecture, perception, motion control, simulation, robot learning and sim-to-real workflows through guided projects.",
    learningOutcomes: [
      "Explain Physical AI and embodied intelligence",
      "Understand humanoid robot structures, joints and degrees of freedom",
      "Work with robot sensors, actuators and balance concepts",
      "Explore robot perception and vision-based interaction",
      "Develop and evaluate a simulated intelligent humanoid robot",
    ],
  },


  {
    id: "ros2-autonomous-mobile-robotics",
    title: "ROS 2 & Autonomous Mobile Robotics",
    category: "Robotics",
    level: "Intermediate",
    duration: "4 Months",
    chapters: 10,
    students: 0,
    progress: 0,
    status: "Available",
    price: 49,
    regularPrice: 49,
    launchLimit: 100,
    certificate: true,
    image: `${BASE}images/courses/ros2-autonomous-mobile-robotics.jpg`,
    description:
      "Develop autonomous mobile robot applications with ROS 2, Python, robot modelling, sensor integration, simulation, SLAM, localization and navigation.",
    learningOutcomes: [
      "Understand ROS 2 nodes, topics, services and actions",
      "Build robot software components using Python and ROS 2 tools",
      "Model and visualise mobile robots using URDF and RViz",
      "Work with LiDAR, IMU, odometry and simulation environments",
      "Explore mapping, localization and autonomous navigation with Nav2",
    ],
  },


  {
    id: "autonomous-drones-ai-navigation",
    title: "Autonomous Drones & AI-Based Navigation",
    category: "Robotics",
    level: "Intermediate to Advanced",
    duration: "4 Months",
    chapters: 10,
    students: 0,
    progress: 0,
    status: "Available",
    price: 49,
    regularPrice: 49,
    launchLimit: 100,
    certificate: true,
    image: `${BASE}images/courses/autonomous-drones-ai-navigation.jpg`,
    description:
      "Explore UAV systems, flight-controller concepts, navigation sensors, telemetry, computer vision and autonomous mission planning through simulation-led projects.",
    learningOutcomes: [
      "Explain UAV architecture, flight-control systems and safety principles",
      "Understand propulsion, ESCs, batteries and power management",
      "Interpret IMU, GNSS and other navigation sensor data",
      "Explore drone simulation, telemetry and mission planning",
      "Apply computer vision concepts to simulated autonomous drone tasks",
    ],
  },

  {
    id: "ai-robotic-arm-industrial-manipulation", title: "AI Robotic Arm & Industrial Manipulation", category: "Robotics", level: "Intermediate to Advanced", duration: "3 Months", chapters: 10, students: 0, progress: 0, status: "Available", price: 49, regularPrice: 49, launchLimit: 100, certificate: true,
    image: `${BASE}images/courses/ai-robotic-arm.jpg`, description: "Learn robotic manipulators from mechanics and kinematics to computer vision, grasp planning, ROS 2 and MoveIt 2. Build a simulation-led pick-and-place and object-sorting system.", learningOutcomes: ["Explain manipulator structure and degrees of freedom","Apply introductory forward and inverse kinematics","Use Python and vision concepts for object recognition","Understand ROS 2 and MoveIt 2 manipulation workflows","Demonstrate a simulated pick-and-place sorting task"]
  },

  {
    id: "edge-ai-smart-robotics-jetson", title: "Edge AI & Smart Robotics with NVIDIA Jetson", category: "AI", level: "Advanced", duration: "3 Months", chapters: 10, students: 0, progress: 0, status: "Available", price: 49, regularPrice: 49, launchLimit: 100, certificate: true,
    image: `${BASE}images/courses/edge-ai-jetson.jpg`, description: "Deploy computer vision and deep-learning models on edge hardware. Learn NVIDIA Jetson workflows, camera integration, model optimisation and real-time intelligent robot applications.", learningOutcomes: ["Explain edge AI architecture and Jetson development workflows","Prepare Linux and Python for edge inference","Run computer-vision models on camera input","Understand model export and TensorRT optimisation","Integrate local AI perception into a robot application"]
  },

  {
    id: "robot-simulation-digital-twin-engineering", title: "Robot Simulation & Digital Twin Engineering", category: "Robotics", level: "Intermediate to Advanced", duration: "3 Months", chapters: 10, students: 0, progress: 0, status: "Available", price: 49, regularPrice: 49, launchLimit: 100, certificate: true,
    image: `${BASE}images/courses/robot-digital-twin.jpg`, description: "Create virtual robot models and digital-twin environments using URDF, Gazebo, ROS 2, NVIDIA Isaac Sim and OpenUSD concepts. Validate robot behaviours in simulation before hardware deployment.", learningOutcomes: ["Create robot descriptions using URDF and Xacro concepts","Build physics-based simulation environments","Connect simulated robots with ROS 2","Understand Isaac Sim and OpenUSD workflows","Develop and test a basic robot digital twin"]
  },

  {
    id: "industrial-robotics-collaborative-robots", title: "Industrial Robotics & Collaborative Robots", category: "Robotics", level: "Intermediate", duration: "3 Months", chapters: 10, students: 0, progress: 0, status: "Available", price: 49, regularPrice: 49, launchLimit: 100, certificate: true,
    image: `${BASE}images/courses/industrial-cobots.jpg`, description: "Explore industrial robot cells, coordinate systems, PLC integration, machine vision, collaborative robot applications and risk-aware automation through simulation and practical design exercises.", learningOutcomes: ["Explain industrial robot and automation-cell architecture","Understand robot coordinates and programming concepts","Integrate PLC-style logic, sensors and robot I/O","Apply machine vision and collaborative robot concepts","Design a simulated industrial automation cell"]
  },

  {
    id: "healthcare-assistive-robotics", title: "Healthcare & Assistive Robotics", category: "Robotics", level: "Intermediate", duration: "2 Months", chapters: 10, students: 0, progress: 0, status: "Available", price: 49, regularPrice: 49, launchLimit: 100, certificate: true,
    image: `${BASE}images/courses/healthcare-robotics.jpg`, description: "Study assistive robotic systems, human-robot interaction, sensing, indoor navigation and safe prototype development for healthcare support applications.", learningOutcomes: ["Identify healthcare and assistive robotics applications","Apply human-centred and accessible design principles","Understand sensing and indoor navigation concepts","Design safety-conscious supervised robot prototypes","Evaluate privacy, usability and reliability"]
  },

  {
    id: "swarm-robotics-multi-robot-systems", title: "Swarm Robotics & Multi-Robot Systems", category: "Robotics", level: "Advanced", duration: "3 Months", chapters: 10, students: 0, progress: 0, status: "Available", price: 49, regularPrice: 49, launchLimit: 100, certificate: true,
    image: `${BASE}images/courses/swarm-robotics.jpg`, description: "Develop cooperative multi-robot systems using wireless communication, distributed coordination, formation control, collision avoidance and multi-agent simulation.", learningOutcomes: ["Explain swarm and multi-agent robotics principles","Build communication concepts for connected robots","Apply formation and distributed coordination","Understand collision avoidance and fault tolerance","Evaluate a cooperative multi-robot task"]
  },

  {
    id: "vision-language-action-robotics", title: "Vision-Language-Action (VLA) Robotics", category: "AI", level: "Advanced", duration: "3 Months", chapters: 10, students: 0, progress: 0, status: "Available", price: 49, regularPrice: 49, launchLimit: 100, certificate: true,
    image: `${BASE}images/courses/vla-robotics.jpg`, description: "Explore vision-language models, robot perception, language-conditioned actions, imitation learning and robot policy evaluation through simulation-led manipulation projects.", learningOutcomes: ["Explain vision-language-action robotics concepts","Understand visual perception and multimodal representations","Design constrained language-to-action workflows","Explore teleoperation and imitation learning","Evaluate simulated language-guided manipulation"]
  }

];

export default courses;
