export const courseContent = {
  "robotics-foundation": {
    chapters: [
      {
        id: 1,

        title: "Introduction to Robotics",

        duration: "20 min",

        video: "https://www.youtube.com/embed/VIDEO_ID",

        pdf: "/pdfs/robotics/chapter1.pdf",

        notes: `
Robotics is the branch of engineering that combines
Mechanical Engineering, Electronics and Computer Science
to design intelligent machines.

In this lesson you will learn:

• What is Robotics
• Types of Robots
• Industrial Applications
• Service Robots
• Educational Robotics
• Future of Robotics
        `,

        quiz: true,

        project: false,

        resources: [
          {
            title: "Chapter Presentation",
            file: "/resources/robotics/chapter1-slides.pdf",
          },
        ],

        code: [
          {
            title: "Hello Robot",
            language: "cpp",
            file: "/code/robotics/hello_robot.ino",
          },
        ],
      },

      {
        id: 2,

        title: "Arduino Basics",

        duration: "35 min",

        video: "",

        pdf: "",

        notes: `
Learn the basic electronic components used
inside every robot.

Topics include:

• Resistor
• Capacitor
• LED
• Diode
• Transistor
• Breadboard
        `,

        quiz: true,

        project: false,

        resources: [],

        code: [],
      },

      {
        id: 3,

        title: "Sensors & Actuators",

        duration: "45 min",

        video: "",

        pdf: "",

        notes: `
Introduction to Arduino IDE.

Writing the first program.

Uploading code.

Understanding setup()

Understanding loop()
        `,

        quiz: true,

        project: true,

        resources: [],

        code: [],
      },

      {
        id: 4,

        title: "Motor Driver (L298N)",

        duration: "40 min",

        video: "",

        pdf: "",

        notes: "",

        quiz: true,

        project: true,

        resources: [],

        code: [],
      },

      {
        id: 5,

        title: "Bluetooth Robot",

        duration: "45 min",

        video: "",

        pdf: "",

        notes: "",

        quiz: true,

        project: true,

        resources: [],

        code: [],
      },

      {
        id: 6,

        title: "Obstacle Avoiding Robot",

        duration: "60 min",

        video: "",

        pdf: "",

        notes: "",

        quiz: true,

        project: true,

        resources: [],

        code: [],
      },

      {
        id: 7,

        title: "Line Following Robot",

        duration: "60 min",

        video: "",

        pdf: "",

        notes: "",

        quiz: true,

        project: true,

        resources: [],

        code: [],
      },

      {
        id: 8,

        title: "Voice Controlled Robot",

        duration: "90 min",

        video: "",

        pdf: "",

        notes: "",

        quiz: true,

        project: true,

        resources: [],

        code: [],
      },

      {
        id: 9,
        title: "AI Robot Integration",
        duration: "75 min",
        video: "",
        pdf: "",
        notes: "",
        quiz: true,
        project: true,
        resources: [],
        code: [],
      },

      {
        id: 10,
        title: "Final Project: Multi-Mode Mobile Robot",
        duration: "90 min",
        video: "",
        pdf: "",
        notes: "",
        quiz: true,
        project: true,
        resources: [],
        code: [],
      },
    ],
  },

  "arduino-programming": {
    chapters: [
      { id: 1, title: "Introduction to Arduino and the Arduino IDE", duration: "35 min", video: "", pdf: "", notes: "", quiz: true, project: false, resources: [], code: [] },
      { id: 2, title: "Arduino Board Architecture and Development Setup", duration: "40 min", video: "", pdf: "", notes: "", quiz: true, project: false, resources: [], code: [] },
      { id: 3, title: "Embedded C Programming Fundamentals", duration: "50 min", video: "", pdf: "", notes: "", quiz: true, project: false, resources: [], code: [] },
      { id: 4, title: "Digital Input, Output and Push-Button Control", duration: "55 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 5, title: "Analogue Input, ADC and Sensor Reading", duration: "55 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 6, title: "PWM, LED Brightness and Motor Speed Control", duration: "60 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 7, title: "Timers, Interrupts and Switch Debouncing", duration: "60 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 8, title: "Serial, I2C and SPI Communication", duration: "65 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 9, title: "Interfacing Sensors, Displays and Actuators", duration: "75 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 10, title: "Final Project: Smart Arduino Automation System", duration: "90 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
    ],
  },

  "raspberry-pi": {
    chapters: [
      { id: 1, title: "Introduction to Raspberry Pi and Single-Board Computers", duration: "40 min", video: "", pdf: "", notes: "", quiz: true, project: false, resources: [], code: [] },
      { id: 2, title: "Raspberry Pi Hardware, GPIO and Safe Setup", duration: "45 min", video: "", pdf: "", notes: "", quiz: true, project: false, resources: [], code: [] },
      { id: 3, title: "Installing Raspberry Pi OS and Linux Essentials", duration: "55 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 4, title: "Python Programming on Raspberry Pi", duration: "60 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 5, title: "GPIO Programming: LEDs, Buttons and PWM", duration: "60 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 6, title: "Interfacing Sensors, Displays and Actuators", duration: "65 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 7, title: "Networking, SSH and Remote Development", duration: "55 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 8, title: "IoT Communication with MQTT and Web APIs", duration: "70 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 9, title: "Camera, OpenCV and Computer Vision Basics", duration: "75 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 10, title: "Final Project: Smart Raspberry Pi IoT System", duration: "90 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
    ],
  },

  "internet-of-things": {
    chapters: [
      { id: 1, title: "Introduction to IoT and Connected Systems", duration: "40 min", video: "", pdf: "", notes: "", quiz: true, project: false, resources: [], code: [] },
      { id: 2, title: "IoT Architecture, Devices and Communication Models", duration: "50 min", video: "", pdf: "", notes: "", quiz: true, project: false, resources: [], code: [] },
      { id: 3, title: "ESP32 Hardware, Arduino IDE and Development Setup", duration: "55 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 4, title: "Sensors, Actuators and Edge Data Acquisition", duration: "60 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 5, title: "Wi-Fi Networking and HTTP/REST APIs", duration: "65 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 6, title: "MQTT Messaging and Publish-Subscribe Systems", duration: "65 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 7, title: "Cloud Platforms, Databases and IoT Dashboards", duration: "70 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 8, title: "IoT Security, Privacy and Device Management", duration: "65 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 9, title: "Edge Automation, Rules and Real-Time Monitoring", duration: "75 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 10, title: "Final Project: Smart IoT Monitoring and Control System", duration: "90 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
    ],
  },

  "embedded-systems": {
    chapters: [
      { id: 1, title: "Introduction to Embedded Systems and Applications", duration: "40 min", video: "", pdf: "", notes: "", quiz: true, project: false, resources: [], code: [] },
      { id: 2, title: "Microcontrollers, Processors and System Architecture", duration: "50 min", video: "", pdf: "", notes: "", quiz: true, project: false, resources: [], code: [] },
      { id: 3, title: "Digital Electronics, GPIO and Peripheral Interfacing", duration: "55 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 4, title: "Embedded C Programming and Firmware Structure", duration: "60 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 5, title: "Timers, Counters, Interrupts and PWM", duration: "65 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 6, title: "ADC, DAC, Sensors and Actuator Control", duration: "65 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 7, title: "UART, I2C, SPI and CAN Communication", duration: "70 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 8, title: "Memory, Power Management and Reliability", duration: "65 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 9, title: "RTOS Fundamentals, Tasks and Synchronisation", duration: "75 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 10, title: "Final Project: Real-Time Monitoring and Control System", duration: "90 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
    ],
  },

  "artificial-intelligence": {
    chapters: [
      { id: 1, title: "Introduction to Artificial Intelligence and Intelligent Systems", duration: "45 min", video: "", pdf: "", notes: "Understand AI, machine learning and deep learning; explore real-world applications, limitations and the lifecycle of an AI project.", quiz: true, project: false, resources: [], code: [] },
      { id: 2, title: "Python Foundations for AI and Data Handling", duration: "60 min", video: "", pdf: "", notes: "Work with Python basics, notebooks, data structures and introductory data-handling libraries.", quiz: true, project: true, resources: [], code: [] },
      { id: 3, title: "Mathematics, Statistics and Data Preparation for AI", duration: "60 min", video: "", pdf: "", notes: "Explore descriptive statistics, probability, vectors, matrices, features, labels, data cleaning and train-test separation.", quiz: true, project: true, resources: [], code: [] },
      { id: 4, title: "Machine Learning Fundamentals: Supervised and Unsupervised Learning", duration: "70 min", video: "", pdf: "", notes: "Compare regression, classification and clustering; understand training data, features, labels and baseline models.", quiz: true, project: true, resources: [], code: [] },
      { id: 5, title: "Model Training, Evaluation and Overfitting", duration: "65 min", video: "", pdf: "", notes: "Study validation, evaluation metrics, confusion matrices, error analysis, overfitting and model generalisation.", quiz: true, project: true, resources: [], code: [] },
      { id: 6, title: "Neural Networks and Deep Learning Fundamentals", duration: "70 min", video: "", pdf: "", notes: "Understand neurons, layers, weights, activation functions, loss functions, optimisation and introductory deep-learning workflows.", quiz: true, project: true, resources: [], code: [] },
      { id: 7, title: "Computer Vision: Image Processing and Object Detection", duration: "75 min", video: "", pdf: "", notes: "Explore image representation, preprocessing, image classification and object-detection concepts through guided examples.", quiz: true, project: true, resources: [], code: [] },
      { id: 8, title: "Natural Language Processing and Generative AI Fundamentals", duration: "70 min", video: "", pdf: "", notes: "Explore text processing, language-model concepts, prompt design, generative AI workflows and responsible use.", quiz: true, project: true, resources: [], code: [] },
      { id: 9, title: "AI in Robotics: Perception, Decision-Making and Edge Deployment", duration: "75 min", video: "", pdf: "", notes: "Connect AI perception and prediction to robot behaviour; examine sensors, latency, compute constraints, edge deployment and safety.", quiz: true, project: true, resources: [], code: [] },
      { id: 10, title: "Final Project: Build and Evaluate an AI-Powered Application", duration: "90 min", video: "", pdf: "", notes: "Plan and build a small AI application, evaluate its results, document the data and model choices, and explain limitations.", quiz: true, project: true, resources: [], code: [] },
    ],
  },

  "drone-technology": {
    chapters: [
      { id: 1, title: "Introduction to Drones and Aviation Safety", duration: "40 min", video: "", pdf: "", notes: "", quiz: true, project: false, resources: [], code: [] },
      { id: 2, title: "Drone Types, Frames and Multirotor Aerodynamics", duration: "50 min", video: "", pdf: "", notes: "", quiz: true, project: false, resources: [], code: [] },
      { id: 3, title: "Brushless Motors, ESCs, Propellers and Power Systems", duration: "60 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 4, title: "Flight Controllers, IMU Sensors and Stabilisation", duration: "65 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 5, title: "Radio Transmitters, Receivers and Flight Modes", duration: "55 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 6, title: "Drone Assembly, Wiring and Pre-Flight Configuration", duration: "75 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 7, title: "Calibration, PID Tuning and Safe Flight Testing", duration: "70 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 8, title: "GPS, Telemetry and Ground Control Stations", duration: "65 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 9, title: "Autonomous Missions, Geofencing and Fail-Safes", duration: "75 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 10, title: "Final Project: Build and Test a GPS Quadcopter", duration: "90 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
    ],
  },

  "sensors-and-actuators": {
    chapters: [
      { id: 1, title: "Introduction to Sensors, Actuators and Measurement Systems", duration: "40 min", video: "", pdf: "", notes: "Understand the role of sensors and actuators in automation and robotics. Distinguish input, processing and output stages; review open-loop and closed-loop systems, block diagrams, measurement range, accuracy, precision and resolution.", quiz: true, project: false, resources: [], code: [] },
      { id: 2, title: "Sensor Principles, Characteristics and Signal Conditioning", duration: "55 min", video: "", pdf: "", notes: "Explore resistive, capacitive, inductive, optical and magnetic sensing principles. Study analogue and digital outputs, sensitivity, linearity, hysteresis, response time, noise, filtering, pull-up and pull-down resistors, voltage dividers and safe signal conditioning.", quiz: true, project: true, resources: [], code: [] },
      { id: 3, title: "Digital and Analogue Sensors: Temperature, Light, Distance and Motion", duration: "60 min", video: "", pdf: "", notes: "Interface common temperature, humidity, light, ultrasonic, infrared, proximity and motion sensors. Compare analogue, digital and pulse-based readings; learn calibration, threshold selection, sampling and practical troubleshooting.", quiz: true, project: true, resources: [], code: [] },
      { id: 4, title: "Microcontroller Interfacing: GPIO, ADC, PWM and Communication", duration: "65 min", video: "", pdf: "", notes: "Connect sensors and output devices to a microcontroller using GPIO and ADC. Understand PWM, digital timing, interrupt-driven inputs and common I2C, SPI and UART interfaces, including wiring, voltage compatibility and shared-ground requirements.", quiz: true, project: true, resources: [], code: [] },
      { id: 5, title: "Actuator Fundamentals: LEDs, Buzzers, Relays and Solenoids", duration: "55 min", video: "", pdf: "", notes: "Study electrical and electromechanical output devices, their ratings and operating principles. Drive indicators, buzzers, relays and solenoids using suitable transistor or MOSFET driver stages, flyback protection and isolation where required.", quiz: true, project: true, resources: [], code: [] },
      { id: 6, title: "DC Motors, Motor Drivers and Speed-Direction Control", duration: "65 min", video: "", pdf: "", notes: "Understand brushed DC motor operation, torque, speed, current and back EMF. Use an H-bridge motor driver to control direction and PWM speed, and learn current limits, power supply selection, decoupling and safe motor wiring.", quiz: true, project: true, resources: [], code: [] },
      { id: 7, title: "Servo Motors, Stepper Motors and Position Control", duration: "65 min", video: "", pdf: "", notes: "Compare positional and continuous-rotation servos with stepper motors. Learn servo pulse control, step and direction signals, stepping modes, torque-speed trade-offs, homing concepts and mechanical load considerations.", quiz: true, project: true, resources: [], code: [] },
      { id: 8, title: "Closed-Loop Control, Feedback and Sensor Calibration", duration: "70 min", video: "", pdf: "", notes: "Build feedback-based systems using measured values and actuator response. Explore setpoints, error, dead bands, hysteresis, calibration, filtering and introductory on-off and PID control concepts; assess stability and response in practical systems.", quiz: true, project: true, resources: [], code: [] },
      { id: 9, title: "Designing Reliable Sensor-Actuator Automation Systems", duration: "70 min", video: "", pdf: "", notes: "Combine multiple sensors and actuators into a structured automation workflow. Apply state machines, interlocks, fail-safe states, fault detection, power budgeting, wiring discipline and systematic testing for dependable operation.", quiz: true, project: true, resources: [], code: [] },
      { id: 10, title: "Final Project: Build a Smart Sensor-Based Automation System", duration: "90 min", video: "", pdf: "", notes: "Plan and build a microcontroller-based automation prototype using at least two sensor inputs and two controlled outputs. Document the circuit, program logic, calibration, test cases, safety measures and observed system behaviour.", quiz: true, project: true, resources: [], code: [] },
    ],
  },

  "pcb-design-hardware-development": {
    chapters: [
      { id: 1, title: "Electronic Product Development and PCB Design Workflow", duration: "40 min", video: "", pdf: "", notes: "", quiz: true, project: false, resources: [], code: [] },
      { id: 2, title: "Electronic Components, Datasheets and Component Selection", duration: "50 min", video: "", pdf: "", notes: "", quiz: true, project: false, resources: [], code: [] },
      { id: 3, title: "Schematic Capture and Circuit Design", duration: "60 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 4, title: "Power Supply, Protection and Signal Integrity Fundamentals", duration: "65 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 5, title: "PCB Stack-Up, Footprints and Board Planning", duration: "60 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 6, title: "Component Placement and PCB Routing", duration: "75 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 7, title: "Grounding, EMI/EMC, Thermal and Reliability Design", duration: "70 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 8, title: "Design Rule Checks, DFM and Manufacturing Files", duration: "65 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 9, title: "PCB Assembly, Soldering, Bring-Up and Debugging", duration: "75 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
      { id: 10, title: "Final Project: Design and Validate a Complete PCB", duration: "90 min", video: "", pdf: "", notes: "", quiz: true, project: true, resources: [], code: [] },
    ],
  },

  "physical-ai-humanoid-robotics": {
    chapters: [
      { id: 1, title: "Introduction to Physical AI and Embodied Intelligence", duration: "50 min", video: "", pdf: "", notes: "Understand Physical AI, embodied intelligence and the perception-action loop. Compare virtual AI systems with agents that sense and act in physical environments. Discuss real-world applications, safety and current limitations.", quiz: true, project: false, resources: [], code: [] },
      { id: 2, title: "Humanoid Robot Architecture and Degrees of Freedom", duration: "60 min", video: "", pdf: "", notes: "Explore humanoid body structure, kinematic chains, joints, degrees of freedom, coordinate frames and the roles of the head, torso, arms, hands and legs. Interpret basic robot specifications.", quiz: true, project: false, resources: [], code: [] },
      { id: 3, title: "Actuators, Drives and Robotic Joint Control", duration: "65 min", video: "", pdf: "", notes: "Study electric motors, gear reduction, torque, speed, encoders and joint-level control. Compare servo and other actuator arrangements and learn safe limits for simulated and educational hardware.", quiz: true, project: false, resources: [], code: [] },
      { id: 4, title: "Sensors, IMU and Balance Fundamentals", duration: "65 min", video: "", pdf: "", notes: "Explore cameras, depth sensors, force/torque sensing, joint encoders and inertial measurement units. Understand orientation, centre of mass, support polygon and introductory balance concepts.", quiz: true, project: false, resources: [], code: [] },
      { id: 5, title: "Python Tools and Robot Software Architecture", duration: "60 min", video: "", pdf: "", notes: "Use Python concepts and modular software design to connect perception, planning and control components. Introduce message-based robot architectures and data flow between subsystems.", quiz: true, project: false, resources: [], code: [] },
      { id: 6, title: "Computer Vision and Multimodal Robot Perception", duration: "70 min", video: "", pdf: "", notes: "Understand image acquisition, object detection, depth and scene understanding. Explore how visual and sensor inputs can be combined to estimate the state of a robot and its surroundings.", quiz: true, project: true, resources: [], code: [] },
      { id: 7, title: "Simulation with NVIDIA Isaac Sim and ROS 2 Concepts", duration: "75 min", video: "", pdf: "", notes: "Explore simulation workflows, robot assets, virtual sensors and physics-based scenes. Introduce the role of ROS 2 interfaces and simulation as a safe environment for development and testing.", quiz: true, project: false, resources: [], code: [] },
      { id: 8, title: "Motion Planning, Manipulation and Human-Robot Interaction", duration: "75 min", video: "", pdf: "", notes: "Study task planning, basic trajectory concepts, grasping, collision awareness and interaction design. Examine voice or language-based commands as a high-level interface, with safety checks before action.", quiz: true, project: true, resources: [], code: [] },
      { id: 9, title: "Robot Learning, Reinforcement Learning and Sim-to-Real", duration: "75 min", video: "", pdf: "", notes: "Introduce learning-based control, reward design, training environments, domain randomisation and evaluation. Explain the sim-to-real gap and why validation is essential before real-world deployment.", quiz: true, project: false, resources: [], code: [] },
      { id: 10, title: "Final Project: Simulated Intelligent Humanoid Robot", duration: "90 min", video: "", pdf: "", notes: "Plan and demonstrate a simulated humanoid workflow that receives a command, perceives a scene, selects a safe action and reports its result. Document architecture, tests, limitations and next steps.", quiz: true, project: true, resources: [], code: [] }
    ],
  },

  "ros2-autonomous-mobile-robotics": {
    chapters: [
      { id: 1, title: "Introduction to ROS 2 and Autonomous Mobile Robotics", duration: "45 min", video: "", pdf: "", notes: "Understand the role of ROS 2 in modern robotics, the ROS graph, packages, distributions and the architecture of an autonomous mobile robot. Identify the main software and hardware subsystems.", quiz: true, project: false, resources: [], code: [] },
      { id: 2, title: "Linux, Ubuntu and ROS 2 Development Environment", duration: "55 min", video: "", pdf: "", notes: "Prepare an Ubuntu-based development environment, use terminal essentials, understand workspaces and packages, and explore ROS 2 command-line tools. Review environment setup and troubleshooting.", quiz: true, project: false, resources: [], code: [] },
      { id: 3, title: "ROS 2 Nodes, Topics, Services and Actions", duration: "65 min", video: "", pdf: "", notes: "Create and inspect nodes, publish and subscribe to topics, define service interactions and understand long-running actions. Use command-line tools and message concepts to trace robot data flow.", quiz: true, project: true, resources: [], code: [] },
      { id: 4, title: "Python Programming with ROS 2", duration: "65 min", video: "", pdf: "", notes: "Build simple Python ROS 2 nodes, use parameters and launch files, organise packages and connect sensor inputs to robot behaviours. Introduce quality, logging and debugging practices.", quiz: true, project: true, resources: [], code: [] },
      { id: 5, title: "Robot Modelling with URDF, TF and RViz", duration: "70 min", video: "", pdf: "", notes: "Describe a mobile robot using URDF, understand links and joints, explore coordinate frames and TF, and visualise robot models and sensor data using RViz.", quiz: true, project: true, resources: [], code: [] },
      { id: 6, title: "Mobile Robot Sensors: LiDAR, IMU and Odometry", duration: "70 min", video: "", pdf: "", notes: "Understand range sensing, inertial measurement, wheel encoders and odometry. Explore sensor messages, coordinate frames, data quality and the role of sensor fusion in robot localisation.", quiz: true, project: false, resources: [], code: [] },
      { id: 7, title: "Gazebo Simulation and Robot Testing", duration: "75 min", video: "", pdf: "", notes: "Build a simulated mobile robot environment, add virtual sensors, inspect physics and test robot behaviours safely. Compare simulation observations with expected system behaviour.", quiz: true, project: true, resources: [], code: [] },
      { id: 8, title: "SLAM, Mapping and Localization", duration: "80 min", video: "", pdf: "", notes: "Understand occupancy maps, simultaneous localization and mapping, map representation and localization concepts. Explore how a robot estimates its pose while building or using a map.", quiz: true, project: true, resources: [], code: [] },
      { id: 9, title: "Autonomous Navigation with Nav2", duration: "85 min", video: "", pdf: "", notes: "Explore navigation goals, path planning, costmaps, obstacle avoidance and behaviour trees using the Nav2 framework. Tune and evaluate a simulated navigation workflow.", quiz: true, project: true, resources: [], code: [] },
      { id: 10, title: "Final Project: Build an Autonomous Mobile Robot", duration: "90 min", video: "", pdf: "", notes: "Integrate a robot model, sensor streams, mapping or a prepared map, localization and navigation. Demonstrate a simulated robot reaching goals while avoiding obstacles and document test results.", quiz: true, project: true, resources: [], code: [] }
    ],
  },

  "autonomous-drones-ai-navigation": {
    chapters: [
      { id: 1, title: "Introduction to Autonomous UAV Systems", duration: "45 min", video: "", pdf: "", notes: "Understand UAV categories, multirotor architecture, autonomy levels and common applications. Introduce the flight stack, mission computer, ground-control station and the importance of operational safety and local regulations.", quiz: true, project: false, resources: [], code: [] },
      { id: 2, title: "Drone Hardware and Flight Controller Architecture", duration: "60 min", video: "", pdf: "", notes: "Explore the roles of the frame, flight controller, companion computer, receiver, sensors and communication links. Understand the separation between flight stabilisation and higher-level autonomy.", quiz: true, project: true, resources: [], code: [] },
      { id: 3, title: "Propulsion, ESCs, Batteries and Power Management", duration: "65 min", video: "", pdf: "", notes: "Learn the principles of brushless motors, electronic speed controllers, propellers, battery ratings and power distribution. Discuss thrust, efficiency, thermal limits and safe battery handling without requiring live flight.", quiz: true, project: false, resources: [], code: [] },
      { id: 4, title: "IMU, GNSS and Navigation Sensors", duration: "65 min", video: "", pdf: "", notes: "Study accelerometers, gyroscopes, magnetometers, GNSS and barometric sensors. Understand coordinate frames, sensor calibration, drift, positioning accuracy and introductory sensor-fusion concepts.", quiz: true, project: true, resources: [], code: [] },
      { id: 5, title: "Flight Controller Configuration and Calibration", duration: "65 min", video: "", pdf: "", notes: "Explore flight-controller setup concepts, sensor calibration, parameter configuration, failsafe planning and pre-flight checks using supported simulation or ground-station workflows.", quiz: true, project: true, resources: [], code: [] },
      { id: 6, title: "Python and Drone Software Interfaces", duration: "70 min", video: "", pdf: "", notes: "Introduce Python-based autonomy workflows, command interfaces, telemetry data and MAVLink concepts. Build a safe software workflow using simulation or recorded data rather than unapproved real-world flight.", quiz: true, project: true, resources: [], code: [] },
      { id: 7, title: "Computer Vision and AI-Based Drone Perception", duration: "75 min", video: "", pdf: "", notes: "Explore image acquisition, object detection, tracking and visual scene understanding. Discuss camera geometry, lighting, model limitations and responsible use of aerial computer vision.", quiz: true, project: true, resources: [], code: [] },
      { id: 8, title: "Simulation, GPS Navigation and Mission Planning", duration: "80 min", video: "", pdf: "", notes: "Use a drone simulation environment to understand waypoints, geofencing, mission routes, coordinate systems and autonomous task execution. Compare simulated GPS navigation with real-world constraints.", quiz: true, project: true, resources: [], code: [] },
      { id: 9, title: "Telemetry, Obstacle Awareness and Safety Systems", duration: "75 min", video: "", pdf: "", notes: "Understand telemetry links, status monitoring, obstacle sensing, return-to-home concepts, geofencing, failsafe states and human supervision. Evaluate autonomy limits and risk controls.", quiz: true, project: true, resources: [], code: [] },
      { id: 10, title: "Final Project: AI-Assisted Autonomous Drone Mission", duration: "90 min", video: "", pdf: "", notes: "Design and demonstrate a simulation-led drone mission with a planned route, telemetry monitoring and an AI perception task. Document system architecture, safety checks, test results and limitations.", quiz: true, project: true, resources: [], code: [] }
    ],
  },
};
