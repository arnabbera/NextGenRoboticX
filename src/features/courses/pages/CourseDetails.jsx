import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import courses from "../data/courses";
import CourseEnrollment from "../components/CourseEnrollment";
import { isAdministrator } from "../../../components/auth/AdminRoute";
import { useAuth } from "../../../context/AuthContext";
import ProjectShare from "../../projects/components/ProjectShare";
import CourseSummaryVideo from "../components/CourseSummaryVideo";
import { trackEvent } from "../../../services/analytics";
import CertificateLogo from "../../../components/CertificateLogo";

const COURSE_OVERVIEWS = {
  "robotics-foundation": {
    heading: "Robotics Foundation Course Summary",
    summary: "Learn the fundamentals of robotics, electronics, Arduino, sensors, actuators, motor control, robot design, and intelligent robotic systems through structured lessons and hands-on projects.",
    chapters: [
      "Introduction to Robotics",
      "Arduino Basics",
      "Sensors & Actuators",
      "Motor Driver (L298N)",
      "Bluetooth Robot",
      "Obstacle Avoiding Robot",
      "Line Following Robot",
      "Voice Controlled Robot",
      "AI Robot Integration",
      "Final Project: Multi-Mode Mobile Robot",
    ],
  },
  "sensors-and-actuators": {
    heading: "Sensors & Actuators Course Summary",
    summary: "Build practical skills in sensing, measurement, signal conditioning and actuator control. Progress from common analogue and digital sensors to motors, relays, feedback control and a complete microcontroller-based automation project.",
    chapters: [
      "Introduction to Sensors, Actuators and Measurement Systems",
      "Sensor Principles, Characteristics and Signal Conditioning",
      "Digital and Analogue Sensors: Temperature, Light, Distance and Motion",
      "Microcontroller Interfacing: GPIO, ADC, PWM and Communication",
      "Actuator Fundamentals: LEDs, Buzzers, Relays and Solenoids",
      "DC Motors, Motor Drivers and Speed-Direction Control",
      "Servo Motors, Stepper Motors and Position Control",
      "Closed-Loop Control, Feedback and Sensor Calibration",
      "Designing Reliable Sensor-Actuator Automation Systems",
      "Final Project: Build a Smart Sensor-Based Automation System",
    ],
  },
  "autonomous-drones-ai-navigation": {
    heading: "Autonomous Drones & AI-Based Navigation Course Summary",
    summary: "Explore autonomous UAV technology from drone architecture and flight-controller concepts to navigation sensors, Python interfaces, computer vision, mission planning and safety systems. Practical activities are simulation-led and focus on safe, supervised development rather than unsupervised real-world flight.",
    chapters: [
      "Introduction to Autonomous UAV Systems",
      "Drone Hardware and Flight Controller Architecture",
      "Propulsion, ESCs, Batteries and Power Management",
      "IMU, GNSS and Navigation Sensors",
      "Flight Controller Configuration and Calibration",
      "Python and Drone Software Interfaces",
      "Computer Vision and AI-Based Drone Perception",
      "Simulation, GPS Navigation and Mission Planning",
      "Telemetry, Obstacle Awareness and Safety Systems",
      "Final Project: AI-Assisted Autonomous Drone Mission",
    ],
  },
  "ros2-autonomous-mobile-robotics": {
    heading: "ROS 2 & Autonomous Mobile Robotics Course Summary",
    summary: "Learn to develop autonomous mobile robot software using ROS 2. Progress from Linux and ROS communication concepts to robot modelling, sensor integration, simulation, SLAM, localization and autonomous navigation. The capstone is designed around a simulated mobile robot, so learners can practise core workflows without requiring a physical robot.",
    chapters: [
      "Introduction to ROS 2 and Autonomous Mobile Robotics",
      "Linux, Ubuntu and ROS 2 Development Environment",
      "ROS 2 Nodes, Topics, Services and Actions",
      "Python Programming with ROS 2",
      "Robot Modelling with URDF, TF and RViz",
      "Mobile Robot Sensors: LiDAR, IMU and Odometry",
      "Gazebo Simulation and Robot Testing",
      "SLAM, Mapping and Localization",
      "Autonomous Navigation with Nav2",
      "Final Project: Build an Autonomous Mobile Robot",
    ],
  },
  "physical-ai-humanoid-robotics": {
    heading: "Physical AI & Humanoid Robotics Course Summary",
    summary: "Explore how intelligent systems perceive, reason and act in the physical world. This advanced course introduces humanoid robot structure, sensing, joint control, computer vision, simulation, motion planning and robot learning. Practical work is simulation-led; real humanoid hardware is not required.",
    chapters: [
      "Introduction to Physical AI and Embodied Intelligence",
      "Humanoid Robot Architecture and Degrees of Freedom",
      "Actuators, Drives and Robotic Joint Control",
      "Sensors, IMU and Balance Fundamentals",
      "Python Tools and Robot Software Architecture",
      "Computer Vision and Multimodal Robot Perception",
      "Simulation with NVIDIA Isaac Sim and ROS 2 Concepts",
      "Motion Planning, Manipulation and Human-Robot Interaction",
      "Robot Learning, Reinforcement Learning and Sim-to-Real",
      "Final Project: Simulated Intelligent Humanoid Robot",
    ],
  },
  "artificial-intelligence": {
    heading: "Artificial Intelligence Course Summary",
    summary: "Build a practical foundation in artificial intelligence, Python-based data work, machine learning, neural networks, computer vision and responsible AI. The course moves from core concepts to a guided AI application, with a robotics-focused perspective that complements—but does not repeat—the Robotics Foundation course.",
    chapters: [
      "Introduction to Artificial Intelligence and Intelligent Systems",
      "Python Foundations for AI and Data Handling",
      "Mathematics, Statistics and Data Preparation for AI",
      "Machine Learning Fundamentals: Supervised and Unsupervised Learning",
      "Model Training, Evaluation and Overfitting",
      "Neural Networks and Deep Learning Fundamentals",
      "Computer Vision: Image Processing and Object Detection",
      "Natural Language Processing and Generative AI Fundamentals",
      "AI in Robotics: Perception, Decision-Making and Edge Deployment",
      "Final Project: Build and Evaluate an AI-Powered Application",
    ],
  },
  "arduino-programming": {
    heading: "Arduino Programming Course Summary",
    summary: "Learn Arduino programming from board setup and Embedded C fundamentals through digital and analogue interfacing, PWM, interrupts, communication protocols, sensors, actuators, and a complete smart automation project.",
    chapters: [
      "Introduction to Arduino and the Arduino IDE",
      "Arduino Board Architecture and Development Setup",
      "Embedded C Programming Fundamentals",
      "Digital Input, Output and Push-Button Control",
      "Analogue Input, ADC and Sensor Reading",
      "PWM, LED Brightness and Motor Speed Control",
      "Timers, Interrupts and Switch Debouncing",
      "Serial, I2C and SPI Communication",
      "Interfacing Sensors, Displays and Actuators",
      "Final Project: Smart Arduino Automation System",
    ],
  },
  "raspberry-pi": {
    heading: "Raspberry Pi Development Course Summary",
    summary: "Learn Raspberry Pi development from safe hardware setup and Linux administration through Python, GPIO, networking, IoT communication, computer vision, and a complete smart connected-system project.",
    chapters: [
      "Introduction to Raspberry Pi and Single-Board Computers",
      "Raspberry Pi Hardware, GPIO and Safe Setup",
      "Installing Raspberry Pi OS and Linux Essentials",
      "Python Programming on Raspberry Pi",
      "GPIO Programming: LEDs, Buttons and PWM",
      "Interfacing Sensors, Displays and Actuators",
      "Networking, SSH and Remote Development",
      "IoT Communication with MQTT and Web APIs",
      "Camera, OpenCV and Computer Vision Basics",
      "Final Project: Smart Raspberry Pi IoT System",
    ],
  },
  "drone-technology": {
    heading: "Drone Technology Course Summary",
    summary: "Learn how multirotor drones fly, how their electrical and control systems work, and how to assemble, configure, calibrate, test, and operate a GPS-enabled quadcopter safely.",
    chapters: [
      "Introduction to Drones and Aviation Safety",
      "Drone Types, Frames and Multirotor Aerodynamics",
      "Brushless Motors, ESCs, Propellers and Power Systems",
      "Flight Controllers, IMU Sensors and Stabilisation",
      "Radio Transmitters, Receivers and Flight Modes",
      "Drone Assembly, Wiring and Pre-Flight Configuration",
      "Calibration, PID Tuning and Safe Flight Testing",
      "GPS, Telemetry and Ground Control Stations",
      "Autonomous Missions, Geofencing and Fail-Safes",
      "Final Project: Build and Test a GPS Quadcopter",
    ],
  },
  "embedded-systems": {
    heading: "Embedded Systems Course Summary",
    summary: "Learn how resource-constrained electronic products are designed and programmed, from microcontroller architecture and Embedded C through peripherals, real-time control, communication buses, power management, RTOS concepts, and a complete monitoring-and-control capstone.",
    chapters: [
      "Introduction to Embedded Systems and Applications",
      "Microcontrollers, Processors and System Architecture",
      "Digital Electronics, GPIO and Peripheral Interfacing",
      "Embedded C Programming and Firmware Structure",
      "Timers, Counters, Interrupts and PWM",
      "ADC, DAC, Sensors and Actuator Control",
      "UART, I2C, SPI and CAN Communication",
      "Memory, Power Management and Reliability",
      "RTOS Fundamentals, Tasks and Synchronisation",
      "Final Project: Real-Time Monitoring and Control System",
    ],
  },
  "internet-of-things": {
    heading: "Internet of Things Course Summary",
    summary: "Learn how connected products sense the physical world, exchange information securely, process data at the edge and in the cloud, and turn real-time information into useful monitoring and control applications.",
    chapters: [
      "Introduction to IoT and Connected Systems",
      "IoT Architecture, Devices and Communication Models",
      "ESP32 Hardware, Arduino IDE and Development Setup",
      "Sensors, Actuators and Edge Data Acquisition",
      "Wi-Fi Networking and HTTP/REST APIs",
      "MQTT Messaging and Publish-Subscribe Systems",
      "Cloud Platforms, Databases and IoT Dashboards",
      "IoT Security, Privacy and Device Management",
      "Edge Automation, Rules and Real-Time Monitoring",
      "Final Project: Smart IoT Monitoring and Control System",
    ],
  },
  "pcb-design-hardware-development": {
    heading: "PCB Design & Hardware Development Course Summary",
    summary: "Learn the complete hardware-development workflow—from requirements, component selection and schematic capture through PCB layout, manufacturing files, assembly, bring-up, testing and design validation.",
    chapters: [
      "Electronic Product Development and PCB Design Workflow",
      "Electronic Components, Datasheets and Component Selection",
      "Schematic Capture and Circuit Design",
      "Power Supply, Protection and Signal Integrity Fundamentals",
      "PCB Stack-Up, Footprints and Board Planning",
      "Component Placement and PCB Routing",
      "Grounding, EMI/EMC, Thermal and Reliability Design",
      "Design Rule Checks, DFM and Manufacturing Files",
      "PCB Assembly, Soldering, Bring-Up and Debugging",
      "Final Project: Design and Validate a Complete PCB",
    ],
  },
  "ai-robotic-arm-industrial-manipulation": { heading: "AI Robotic Arm & Industrial Manipulation Course Summary", summary: "Learn robotic manipulators from mechanics and kinematics to computer vision, grasp planning, ROS 2 and MoveIt 2. Build a simulation-led pick-and-place and object-sorting system.", chapters: ["Introduction to Robotic Manipulators","Robot Arm Mechanics, Joints and Degrees of Freedom","Servo, Stepper and Actuator Control","Forward and Inverse Kinematics","Python Programming for Robotic Arms","Computer Vision and Object Detection","AI-Based Object Recognition and Sorting","ROS 2, MoveIt 2 and Motion Planning","Pick-and-Place Automation and Grasping","Final Project: AI-Powered Object Sorting Robotic Arm"] },
  "edge-ai-smart-robotics-jetson": { heading: "Edge AI & Smart Robotics with NVIDIA Jetson Course Summary", summary: "Deploy computer vision and deep-learning models on edge hardware. Learn NVIDIA Jetson workflows, camera integration, model optimisation and real-time intelligent robot applications.", chapters: ["Introduction to Edge AI and Intelligent Robotics","NVIDIA Jetson Hardware and Development Setup","Linux and Python for Edge Devices","Camera Integration and OpenCV","Deep Learning and Object Detection on Edge","Model Deployment with PyTorch and ONNX","TensorRT Optimisation and Inference","Real-Time Sensor and Robot Integration","Edge AI Performance, Power and Reliability","Final Project: Intelligent Edge AI Robot"] },
  "robot-simulation-digital-twin-engineering": { heading: "Robot Simulation & Digital Twin Engineering Course Summary", summary: "Create virtual robot models and digital-twin environments using URDF, Gazebo, ROS 2, NVIDIA Isaac Sim and OpenUSD concepts. Validate robot behaviours in simulation before hardware deployment.", chapters: ["Introduction to Robot Simulation and Digital Twins","Robot Modelling with URDF and Xacro","Gazebo Simulation Environment and Physics","Virtual Sensors, Actuators and World Building","ROS 2 Integration and Simulation Bridges","NVIDIA Isaac Sim and OpenUSD Concepts","Digital Twin Architecture and Data Flow","Synthetic Data and Simulation-Based Testing","Sim-to-Real Validation and Limitations","Final Project: Digital Twin of an Autonomous Robot"] },
  "industrial-robotics-collaborative-robots": { heading: "Industrial Robotics & Collaborative Robots Course Summary", summary: "Explore industrial robot cells, coordinate systems, PLC integration, machine vision, collaborative robot applications and risk-aware automation through simulation and practical design exercises.", chapters: ["Industrial Robotics Fundamentals and Applications","Robot Coordinate Systems and Workspaces","Industrial Robot Programming Concepts","PLC Fundamentals and Robot Integration","Industrial Sensors, Actuators and Safety I/O","Machine Vision for Manufacturing","Collaborative Robots and Human-Robot Interaction","Robot Cell Layout and Cycle-Time Concepts","Risk Assessment and Safe Automation Design","Final Project: Simulated Automated Assembly Cell"] },
  "healthcare-assistive-robotics": { heading: "Healthcare & Assistive Robotics Course Summary", summary: "Study assistive robotic systems, human-robot interaction, sensing, indoor navigation and safe prototype development for healthcare support applications.", chapters: ["Introduction to Healthcare and Assistive Robotics","Assistive Robot Design and User Requirements","Human-Robot Interaction and Accessibility","Sensors for Context and Activity Monitoring","Assistive Robotic Arm Mechanisms and Control","Indoor Mobile Robot Navigation","Obstacle Detection and Safe Motion","Healthcare Workflow and Privacy Considerations","Prototype Validation, Reliability and Ethics","Final Project: Hospital Assistance Robot Prototype"] },
  "swarm-robotics-multi-robot-systems": { heading: "Swarm Robotics & Multi-Robot Systems Course Summary", summary: "Develop cooperative multi-robot systems using wireless communication, distributed coordination, formation control, collision avoidance and multi-agent simulation.", chapters: ["Introduction to Swarm Robotics and Multi-Agent Systems","Multi-Robot Hardware and System Architecture","Wireless Communication with ESP32 and Wi-Fi","Robot Identification and Distributed Coordination","Formation Control and Cooperative Movement","Distributed Decision-Making and Swarm Algorithms","Collision Avoidance and Shared-Area Navigation","Multi-Robot Simulation and Experiment Design","Performance Evaluation and Fault Tolerance","Final Project: Cooperative Multi-Robot System"] },
  "vision-language-action-robotics": { heading: "Vision-Language-Action (VLA) Robotics Course Summary", summary: "Explore vision-language models, robot perception, language-conditioned actions, imitation learning and robot policy evaluation through simulation-led manipulation projects.", chapters: ["Introduction to Vision-Language-Action Robotics","Computer Vision and Robot Scene Perception","Language Models and Multimodal Representations","Robot State, Actions and Task Interfaces","Language-Conditioned Robot Control","Teleoperation and Demonstration Data Collection","Imitation Learning and Behaviour Cloning","VLA Policies, Evaluation and Failure Analysis","Simulation-Led Manipulation and Safety Constraints","Final Project: Natural-Language-Controlled Robot"] },
};

const COURSE_LEARNING_DETAILS = {
  "robotics-foundation": [
    { title: "Robotics systems and design thinking", text: "Understand how sensing, control, actuation, mechanics and power work together, then translate a problem into a safe robot design." },
    { title: "Essential electronics and Arduino", text: "Read basic circuits, select suitable components, use GPIO safely and write structured Arduino programs for robotic applications." },
    { title: "Sensors and real-world measurement", text: "Interface ultrasonic, infrared and other sensors; validate readings, calibrate thresholds and handle noisy or missing data." },
    { title: "Motors, drivers and motion control", text: "Control DC motors through an L298N H-bridge, apply PWM speed control and implement forward, reverse and differential steering." },
    { title: "Autonomous and connected robots", text: "Build obstacle-avoiding, line-following, Bluetooth and voice-controlled behaviours using staged integration and safe fallback logic." },
    { title: "AI integration and final robot project", text: "Understand practical AI inference, evaluate limitations and combine course skills into a documented multi-mode mobile robot." },
  ],
  "sensors-and-actuators": [
    { title: "Sensor and actuator system fundamentals", text: "Explain how sensors convert physical conditions into electrical signals and how actuators convert electrical commands into physical action within an automated system." },
    { title: "Sensor selection and signal quality", text: "Compare common sensing technologies and interpret range, accuracy, precision, sensitivity, resolution, response time, noise and calibration requirements." },
    { title: "Practical sensor interfacing", text: "Connect temperature, light, distance, proximity and motion sensors; read analogue, digital and pulse outputs and apply suitable signal conditioning." },
    { title: "Microcontroller-based acquisition and control", text: "Use GPIO, ADC, PWM and common serial buses to acquire measurements and command output devices while respecting voltage and current limits." },
    { title: "Safe control of electrical actuators", text: "Select and drive LEDs, buzzers, relays and solenoids using suitable driver circuits, protection components and isolation practices." },
    { title: "Motor control and motion systems", text: "Control DC motor direction and speed, generate servo position commands and understand stepper motor control and mechanical load constraints." },
    { title: "Feedback, calibration and automation logic", text: "Develop threshold-based and closed-loop behaviours using setpoints, feedback, hysteresis, filtering and introductory PID concepts." },
    { title: "Reliable integrated automation design", text: "Combine sensors and actuators using state machines, interlocks, fail-safe states, power budgeting and systematic fault diagnosis." },
    { title: "Sensor-actuator project development", text: "Plan, wire, program, calibrate and test a practical automation prototype, then document its circuit, logic, test results and limitations." },
  ],
  "physical-ai-humanoid-robotics": [
    { title: "Physical AI and embodied intelligence", text: "Explain how an intelligent agent uses perception, decision-making and action to interact with a physical environment, and identify appropriate applications and limitations." },
    { title: "Humanoid structure and kinematics", text: "Interpret humanoid robot architecture, joint types, degrees of freedom, coordinate frames and basic kinematic chains." },
    { title: "Actuation and joint control", text: "Understand actuator selection, torque and speed trade-offs, encoder feedback and safe joint-control principles." },
    { title: "Sensing, state estimation and balance", text: "Describe the roles of cameras, depth sensors, encoders and IMUs, and explain introductory orientation and balance concepts." },
    { title: "Robot software and perception", text: "Structure Python-based robot software and explore computer vision and sensor inputs for scene understanding." },
    { title: "Simulation and ROS 2 workflows", text: "Explore simulated robot environments, virtual sensors and the relationship between simulation tools and ROS 2-based robot software." },
    { title: "Planning and human-robot interaction", text: "Understand motion planning, manipulation, collision awareness and safe command-to-action workflows." },
    { title: "Robot learning and sim-to-real", text: "Explain reinforcement learning concepts, training environments, domain randomisation and the need to validate learned behaviours." },
    { title: "Humanoid robotics capstone", text: "Design and demonstrate a simulated humanoid workflow, evaluate its behaviour and document its architecture, tests and limitations." },
  ],
  "artificial-intelligence": [
    { title: "AI concepts and intelligent systems", text: "Distinguish AI, machine learning and deep learning; identify practical use cases, limitations and the stages of an AI project." },
    { title: "Python for AI workflows", text: "Use Python, notebooks, core data structures and common data libraries to load, inspect, transform and visualise datasets." },
    { title: "Data preparation and mathematical foundations", text: "Work with features, labels, distributions, basic probability, vectors and matrices; clean datasets and avoid data leakage." },
    { title: "Machine learning methods", text: "Understand regression, classification, clustering and train-test workflows, and select a suitable baseline model for a problem." },
    { title: "Training and evaluating models", text: "Apply validation, suitable metrics, confusion matrices and error analysis; recognise overfitting and improve model generalisation." },
    { title: "Neural networks and deep learning", text: "Understand layers, weights, activations, loss, optimisation and the role of deep-learning frameworks through guided examples." },
    { title: "Computer vision applications", text: "Prepare images, understand image classification and object detection, and evaluate model outputs in practical vision tasks." },
    { title: "NLP and generative AI", text: "Explore text preprocessing, language-model concepts, prompt design, common generative-AI workflows and responsible-use considerations." },
    { title: "AI for robotics and edge systems", text: "Connect perception and prediction to robot decisions, and examine deployment constraints such as latency, compute, sensors and safety." },
    { title: "AI application capstone", text: "Plan, build, test and document a small AI-powered application, explain its data and model choices, and communicate limitations." },
  ],
  "arduino-programming": [
    { title: "Arduino architecture and development workflow", text: "Select the correct board and port, use the Arduino IDE, understand sketch structure and diagnose common compile or upload failures." },
    { title: "Embedded C programming foundations", text: "Use variables, data types, operators, conditions, loops, functions, arrays and reusable program structure confidently." },
    { title: "Digital and analogue interfacing", text: "Read buttons and sensors, control LEDs and outputs, use pull-up resistors, debounce switches and interpret ADC measurements." },
    { title: "PWM, timers and interrupts", text: "Control brightness and motor speed, design non-blocking timing with millis() and apply interrupts only where fast event handling is justified." },
    { title: "Device communication protocols", text: "Exchange data through Serial/UART, I2C and SPI while applying correct wiring, addressing, voltage and shared-ground practices." },
    { title: "Sensors, actuators and smart automation", text: "Integrate displays, motors and environmental sensors into a tested final automation system with safe outputs and clear documentation." },
  ],
  "raspberry-pi": [
    { title: "Raspberry Pi hardware and safe setup", text: "Choose suitable hardware, install Raspberry Pi OS, protect 3.3 V GPIO and connect peripherals using verified power and wiring practices." },
    { title: "Linux administration and remote development", text: "Navigate the filesystem, manage packages, users and permissions, use SSH securely and operate a Pi without a dedicated monitor." },
    { title: "Python application development", text: "Write modular Python programs with functions, collections, files, exceptions, virtual environments, logging and reliable cleanup." },
    { title: "GPIO, sensors and actuators", text: "Control LEDs, buttons and PWM, interface common buses and devices, validate sensor data and drive higher-current loads safely." },
    { title: "Networking and secure IoT communication", text: "Publish structured telemetry with MQTT or web APIs using TLS, protected credentials, validation, reconnect backoff and offline-safe behaviour." },
    { title: "Computer vision and production capstone", text: "Capture and process camera images with Picamera2 and OpenCV, then deliver a tested, secured and documented smart IoT system." },
  ],
  "drone-technology": [
    { title: "Flight principles and responsible operation", text: "Understand lift, thrust, torque, multirotor motion, weather limits, operating zones, pre-flight planning, and essential safety responsibilities." },
    { title: "Airframe, propulsion and electrical systems", text: "Select compatible frames, brushless motors, ESCs, propellers, batteries, connectors, power distribution, and protection for a balanced quadcopter." },
    { title: "Flight control and sensor fusion", text: "Understand flight-controller architecture, IMU sensors, attitude estimation, stabilisation loops, firmware configuration, and safe calibration practices." },
    { title: "Radio control and flight modes", text: "Configure transmitters, receivers, channels, arming controls, manual and assisted modes, signal-loss actions, and safe pilot workflows." },
    { title: "GPS, telemetry and autonomous missions", text: "Use ground-control software, telemetry links, GPS navigation, waypoints, geofencing, return-to-home logic, and mission validation." },
    { title: "Assembly, tuning and final quadcopter", text: "Wire and inspect a complete aircraft, verify motor order and direction, tune controlled flight behaviour, document tests, and deliver a GPS quadcopter capstone." },
  ],
  "embedded-systems": [
    { title: "Embedded architecture and design decisions", text: "Distinguish microcontrollers, microprocessors and single-board computers, then select an architecture based on timing, power, memory, cost and reliability constraints." },
    { title: "Embedded C and maintainable firmware", text: "Write structured firmware with data types, bitwise operations, pointers, modules, state machines and defensive error handling suitable for resource-limited devices." },
    { title: "GPIO, timing and real-world interfacing", text: "Configure digital and analogue peripherals, timers, counters, interrupts and PWM while applying safe voltage, grounding and signal-conditioning practices." },
    { title: "Sensors, actuators and communication buses", text: "Acquire and validate measurements, control outputs, and integrate devices using UART, I2C, SPI and CAN with systematic protocol troubleshooting." },
    { title: "Memory, power and dependable operation", text: "Manage stack, heap, non-volatile storage and low-power modes while designing watchdogs, fault handling and recovery paths for reliable field operation." },
    { title: "RTOS design and production capstone", text: "Use tasks, scheduling, queues, semaphores and synchronisation safely, then integrate the course skills into a documented real-time monitoring and control system." },
  ],
  "internet-of-things": [
    { title: "IoT architecture and connected-product design", text: "Understand devices, gateways, networks, edge processing, cloud services and applications, then select an appropriate architecture for a real problem." },
    { title: "ESP32 development and physical interfacing", text: "Configure the ESP32 toolchain, write structured firmware, acquire sensor data and control actuators using safe electrical practices." },
    { title: "HTTP, REST APIs and MQTT communication", text: "Connect devices over Wi-Fi, exchange structured data through web APIs and build dependable publish-subscribe flows using MQTT." },
    { title: "Cloud storage and real-time dashboards", text: "Store telemetry, organise time-series information, visualise device status and create practical alerts and control interfaces." },
    { title: "Security, privacy and reliable operation", text: "Protect credentials and data, validate messages, manage connectivity failures and design safe device recovery and update strategies." },
    { title: "Smart IoT monitoring and control capstone", text: "Integrate sensing, communication, cloud processing, dashboards and actuation into a tested and documented end-to-end IoT system." },
  ],
  "pcb-design-hardware-development": [
    { title: "Hardware requirements and component selection", text: "Convert a product idea into electrical requirements, read datasheets, compare parts and select components based on ratings, availability, cost and lifecycle." },
    { title: "Professional schematic design", text: "Create clear, reviewable schematics with correct symbols, net labels, power architecture, decoupling, protection and interface circuitry." },
    { title: "PCB footprints, placement and routing", text: "Build and verify footprints, plan the board outline and stack-up, place components logically and route power, digital and analogue signals." },
    { title: "Signal integrity, EMI/EMC and reliability", text: "Apply grounding, return-path, thermal, clearance, creepage and noise-control practices for dependable real-world hardware." },
    { title: "Manufacturing and assembly readiness", text: "Run electrical and design-rule checks, perform DFM review and generate Gerber, drill, BOM and pick-and-place files." },
    { title: "Bring-up, debugging and final PCB project", text: "Assemble prototypes safely, use measurement tools, follow a structured bring-up plan and validate a complete manufactured PCB." },
  ],
};

export default function CourseDetails() {
  const { courseId } = useParams();
  const { user, profile } = useAuth();
  const [enrolled, setEnrolled] = useState(false);
  const [courseOffer, setCourseOffer] = useState(null);

  const course = courses.find((c) => c.id === courseId);
  const displayedPrice = courseOffer?.price ?? course?.price ?? 49;
  const regularPrice = courseOffer?.regularPrice ?? course?.regularPrice ?? 49;
  const launchActive = courseOffer?.launchActive ?? false;

  useEffect(() => {
    if (courseId) trackEvent("course_page_view", { courseId });
  }, [courseId]);
  const overview = COURSE_OVERVIEWS[courseId];
  const learningDetails = COURSE_LEARNING_DETAILS[courseId] || course?.learningOutcomes?.map((title) => ({
    title,
    text: "Develop practical understanding through structured lessons, guided exercises, applied examples and course projects.",
  })) || [];

  if (!course) {
    return (
      <div className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h1 className="text-4xl font-bold text-red-600">
          Course Not Found
        </h1>

        <p className="mt-4 text-slate-600">
          The requested course does not exist.
        </p>

        <Link
          to="/courses"
          className="mt-8 inline-block rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
        >
          Back to Courses
        </Link>
      </div>
    );
  }

  if (course.status === "Coming Soon" && !isAdministrator(user, profile)) {
    return (
      <div className="mx-auto mt-12 max-w-2xl rounded-3xl bg-white p-10 text-center shadow-xl">
        <img src={course.image} alt={course.title} className="mx-auto h-56 w-full max-w-lg rounded-2xl object-cover opacity-70" />
        <span className="mt-7 inline-flex rounded-full bg-orange-100 px-4 py-2 font-semibold text-orange-700">Coming Soon</span>
        <h1 className="mt-5 text-4xl font-bold text-slate-900">{course.title}</h1>
        <p className="mt-4 text-lg text-slate-600">This course is currently being prepared and cannot be viewed or enrolled in yet.</p>
        <Link to="/courses" className="mt-8 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">Back to Courses</Link>
      </div>
    );
  }

  return (
    <>
    {!user && (
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 px-6 py-4 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <Link to="/" className="text-xl font-bold text-blue-700">NextGenRoboticX</Link>
          <div className="flex items-center gap-3">
            <Link to="/" className="rounded-xl px-4 py-2 font-semibold text-slate-700 hover:bg-slate-100">Home</Link>
            <Link to="/login?redirect=%2Fdashboard&mode=register" className="rounded-xl px-4 py-2 font-semibold text-blue-700 hover:bg-blue-50">Dashboard</Link>
          </div>
        </div>
      </header>
    )}
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-10 md:pb-10">

      <Link
        to="/courses"
        className="mb-6 inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 shadow-sm transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        aria-label="Back to Courses"
      >
        <span aria-hidden="true">←</span>
        Back to Courses
      </Link>

      {/* Hero Section */}

      <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 shadow-xl">

        <div className="grid items-center gap-10 p-10 lg:grid-cols-2">

          <div className="text-white">

            <span className="rounded-full bg-white/20 px-4 py-2 text-sm">
              {course.category}
            </span>

            <h1 className="mt-6 text-5xl font-bold">
              {course.title}
            </h1>

            <p className="mt-6 text-lg leading-8 text-blue-100">
              {course.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              <span className="rounded-full bg-white/20 px-4 py-2">
                🎓 {course.level}
              </span>

              <span className="rounded-full bg-white/20 px-4 py-2">
                ⏱ {course.duration}
              </span>

              <span className="rounded-full bg-white/20 px-4 py-2">
                📚 {course.chapters} Chapters
              </span>

            </div>

            <div id="course-enrollment" className="mt-8 scroll-mt-28">
              <div className="inline-flex items-end gap-3 rounded-2xl border border-white/25 bg-white/15 px-5 py-4 shadow-lg backdrop-blur">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-blue-100">{launchActive ? "Introductory price" : "One-time course fee"}</p>
                  <div className="mt-1 flex items-baseline gap-3">
                    <p className="text-4xl font-black">₹{displayedPrice}</p>
                    {launchActive && <p className="text-lg text-blue-100 line-through">₹{regularPrice}</p>}
                  </div>
                </div>
                <p className="pb-1 text-sm leading-6 text-blue-100">
                  {launchActive ? "Only for the first 100 students" : "Permanent access"}<br />
                  Complete course, assessments and certificate included
                </p>
              </div>
              <CourseEnrollment course={course} onStatusChange={setEnrolled} onOfferChange={setCourseOffer} />
            </div>

            <CourseSummaryVideo courseId={course.id} />

            {course.status === "Coming Soon" && isAdministrator(user, profile) && (
              <Link
                to={`/courses/${course.id}/learn`}
                className="mt-6 inline-flex rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow-lg transition hover:bg-blue-50"
              >
                Admin: Preview Course Lessons
              </Link>
            )}

          </div>

          <div>

            <img
              src={course.image}
              alt={course.title}
              className="w-full rounded-2xl shadow-2xl"
            />

            <div className="mt-5 overflow-hidden rounded-2xl shadow-lg">
              <ProjectShare
                title={course.title}
                description={`Explore ${course.title} from NextGenRoboticX: ${course.description}`}
                contentType="course"
              />
            </div>

          </div>

        </div>

      </div>

      <CourseTrustSection course={course} />

      {overview && (
        <section className="mt-10 space-y-8 rounded-3xl bg-white p-7 shadow-xl md:p-10" aria-labelledby="robotics-course-overview">
          <div className="max-w-4xl">
            <span className="inline-flex rounded-full bg-blue-100 px-4 py-2 font-semibold text-blue-700">Review before enrollment</span>
            <h2 id="robotics-course-overview" className="mt-5 text-3xl font-bold text-slate-900 md:text-4xl">{overview.heading}</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">{overview.summary}</p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-slate-900">Complete 10-Chapter Curriculum</h3>
            <p className="mt-2 text-slate-600">Every chapter includes structured learning notes, a chapter quiz, and downloadable PDF study material after enrollment.</p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {overview.chapters.map((title, index) => (
                <article key={title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 font-bold text-white">{index + 1}</span>
                    <div>
                      <h4 className="font-bold text-slate-900">{title}</h4>
                      <p className="mt-2 text-sm text-slate-600">✓ Chapter quiz &nbsp; • &nbsp; ✓ PDF study material</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-slate-900">Tests, Assessment and Certificate</h3>
            <div className="mt-6 grid gap-5 lg:grid-cols-3">
              <SummaryCard title="Chapter Quizzes" value="10 quizzes" text="Each chapter includes a knowledge quiz to check understanding before moving forward." />
              <SummaryCard title="Mock Test" value="50 questions • 100 marks" text="Each question carries 2 marks. Use the mock test to prepare for the final assessment." />
              <SummaryCard title="Final Assessment" value="50 questions • 100 marks" text="Score at least 80 marks (80%) to pass and receive the course certificate." />
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
            <h3 className="text-xl font-bold text-emerald-900">Certificate requirement</h3>
            <p className="mt-2 leading-7 text-emerald-800">Complete the course and obtain at least 80 out of 100 marks in the final assessment. After passing, the certificate will be generated and added to your Certificates section.</p>
          </div>
        </section>
      )}

      {/* Learning Outcomes */}

      <div className="mt-10 rounded-2xl bg-white p-8 shadow">

        <h2 className="text-3xl font-bold">
          What You'll Learn
        </h2>

        <p className="mt-3 max-w-4xl leading-7 text-slate-600">
          By the end of this course, you will be able to apply the following knowledge and practical skills in guided exercises, chapter projects and the final assessment.
        </p>

        <div className="mt-7 grid gap-5 md:grid-cols-2">

          {learningDetails.map((item, index) => (

            <div
              key={item.title}
              className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5"
            >

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-700">
                {index + 1}
              </div>

              <div>
                <h3 className="font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{item.text}</p>
              </div>

            </div>

          ))}

        </div>

      </div>

      {/* Instructor */}

      <div className="mt-10 rounded-2xl bg-white p-8 shadow">

        <h2 className="mb-6 text-3xl font-bold">
          Instructor
        </h2>

        <div className="flex flex-col gap-6 md:flex-row md:items-center">

          <img
            src="/images/instructor.png"
            alt="Instructor"
            className="h-28 w-28 rounded-full border object-cover"
          />

          <div>

            <h3 className="text-2xl font-bold">
              Sona Bera
            </h3>

            <p className="mt-2 text-slate-600">
              M.Tech in VLSI & Embedded Systems	• Electronics Engineer • AI & Robotics Trainer
            </p>

            <p className="mt-4 leading-7 text-slate-600">
              10+ years of experience in Embedded Systems,
              Artificial Intelligence, IoT, Robotics and Software Engineering.
            </p>

          </div>

        </div>

      </div>

      <section className="mt-10 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 p-7 text-white shadow-xl md:p-10">
        <h2 className="text-3xl font-bold">{enrolled ? "Continue your course" : "Ready to start learning?"}</h2>
        <p className="mt-3 max-w-3xl text-lg leading-8 text-blue-100">
          {enrolled
            ? "Your enrollment is active. Continue with the lessons, mock test and final assessment."
            : `The ₹${displayedPrice} enrollment option is available at the top of this page, before the curriculum, so you can start whenever you are ready.`}
        </p>
        {!enrolled && !isAdministrator(user, profile) && (
          <a href="#course-enrollment" className="mt-6 inline-flex rounded-xl bg-amber-400 px-6 py-4 font-bold text-slate-950 transition hover:bg-amber-300">
            Enroll Now for ₹{displayedPrice}
          </a>
        )}
        {(enrolled || isAdministrator(user, profile)) && (
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to={`/courses/${course.id}/learn`} className="inline-flex rounded-xl bg-white px-6 py-4 font-semibold text-blue-700 transition hover:scale-105 hover:shadow-xl">🚀 Start Learning</Link>
            {["robotics-foundation", "arduino-programming", "raspberry-pi", "drone-technology", "pcb-design-hardware-development", "internet-of-things"].includes(course.id) && (
              <>
                <Link to={`/courses/${course.id}/mock-test`} className="inline-flex rounded-xl border border-white/40 bg-white/15 px-6 py-4 font-semibold text-white transition hover:bg-white/25">📝 Mock Test</Link>
                <Link to={`/courses/${course.id}/assessment`} className="inline-flex rounded-xl bg-emerald-500 px-6 py-4 font-semibold text-white transition hover:bg-emerald-400">🎓 Assessment</Link>
              </>
            )}
          </div>
        )}
      </section>

    </div>

    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 px-4 py-3 shadow-2xl backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {enrolled ? "Enrollment active" : launchActive ? "Launch offer" : "One-time fee"}
          </p>
          <p className="text-xl font-black text-slate-900">
            {enrolled ? course.title : `₹${displayedPrice}`}
          </p>
        </div>
        {enrolled || isAdministrator(user, profile) ? (
          <Link to={`/courses/${course.id}/learn`} className="shrink-0 rounded-xl bg-emerald-600 px-5 py-3 font-bold text-white">
            Continue Learning
          </Link>
        ) : (
          <a href="#course-enrollment" className="shrink-0 rounded-xl bg-blue-700 px-5 py-3 font-bold text-white">
            Enroll Now
          </a>
        )}
      </div>
    </div>
    </>
  );
}

function CourseTrustSection({ course }) {
  const supportMessage = encodeURIComponent(
    `Hello NextGenRoboticX, I have a question about the ${course.title} course before enrollment.`
  );

  return (
    <section
      className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl"
      aria-labelledby="course-trust-heading"
    >
      <div className="border-b border-slate-200 bg-gradient-to-r from-slate-50 to-blue-50 p-7 md:p-10">
        <span className="inline-flex rounded-full bg-emerald-100 px-4 py-2 font-bold text-emerald-700">
          Verified course information
        </span>
        <h2 id="course-trust-heading" className="mt-4 text-3xl font-black text-slate-900 md:text-4xl">
          See what you receive before enrolling
        </h2>
        <p className="mt-3 max-w-4xl text-lg leading-8 text-slate-600">
          Review the instructor, practical project examples, certificate format, support options and secure-access process before making a payment.
        </p>
      </div>

      <div className="grid gap-6 p-7 md:grid-cols-2 md:p-10">
        <article className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <div className="flex items-center gap-4">
            <img
              src="/images/instructor.png"
              alt="Sona Bera, NextGenRoboticX instructor"
              className="h-20 w-20 rounded-2xl border border-slate-200 bg-white object-cover"
            />
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-blue-700">Course instructor</p>
              <h3 className="mt-1 text-xl font-bold text-slate-900">Sona Bera</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                M.Tech in VLSI &amp; Embedded Systems • Electronics Engineer • AI &amp; Robotics Trainer
              </p>
            </div>
          </div>
          <p className="mt-5 leading-7 text-slate-600">
            More than 10 years of experience across embedded systems, robotics, IoT, AI and software engineering.
          </p>
          <p className="mt-3 rounded-xl bg-blue-50 p-3 text-sm font-semibold text-blue-800">
            The course overview video is available in the hero section above.
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <p className="text-sm font-bold uppercase tracking-wider text-blue-700">Practical evidence</p>
          <h3 className="mt-2 text-xl font-bold text-slate-900">Explore working project examples</h3>
          <p className="mt-3 leading-7 text-slate-600">
            Inspect published robotics, Arduino, IoT, automation, drone and AI project examples before deciding whether the teaching approach suits you.
          </p>
          <Link
            to="/#projects"
            className="mt-5 inline-flex rounded-xl bg-blue-700 px-5 py-3 font-bold text-white transition hover:bg-blue-800"
          >
            View Project Portfolio
          </Link>
        </article>

        <article className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
          <p className="text-sm font-bold uppercase tracking-wider text-emerald-700">Enrollment assurance</p>
          <h3 className="mt-2 text-xl font-bold text-slate-900">Verified payment and permanent access</h3>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
            <li>✓ Razorpay verifies the payment before course access is activated.</li>
            <li>✓ The one-time enrollment is linked to the learner's verified email.</li>
            <li>✓ Course progress, assessments and certificates remain available through the learner account.</li>
            <li>✓ Card, UPI and banking credentials are handled by Razorpay, not stored by NextGenRoboticX.</li>
          </ul>
        </article>

        <article className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
          <p className="text-sm font-bold uppercase tracking-wider text-blue-700">Direct support</p>
          <h3 className="mt-2 text-xl font-bold text-slate-900">Ask before you enroll</h3>
          <p className="mt-3 leading-7 text-slate-600">
            Questions about the curriculum, payment, course access or assessment can be discussed directly with NextGenRoboticX before enrollment.
          </p>
          <a
            href={`https://wa.me/919830068336?text=${supportMessage}`}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex rounded-xl bg-emerald-600 px-5 py-3 font-bold text-white transition hover:bg-emerald-700"
          >
            Ask on WhatsApp
          </a>
        </article>

        <article className="relative overflow-hidden rounded-3xl border-4 border-double border-amber-300 bg-gradient-to-br from-amber-50 via-white to-blue-50 p-7 text-center md:col-span-2 md:p-10">
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-12 text-7xl font-black tracking-widest text-slate-900/5 sm:text-9xl">
            SAMPLE
          </span>
          <div className="relative">
            <CertificateLogo className="w-52 sm:w-72" />
            <h3 className="mt-4 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">Certificate of Completion</h3>
            <p className="mt-4 text-slate-600">This sample demonstrates the certificate format awarded for</p>
            <p className="mt-2 text-2xl font-black text-blue-800">{course.title}</p>
            <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-600">
              The learner's name and completion details are generated after completing the course and scoring at least 80% in the final assessment.
            </p>
            <div className="mx-auto mt-7 h-px w-52 bg-slate-400" />
            <p className="mt-2 text-sm font-semibold text-slate-600">Instructor verification</p>
            <p className="mt-5 text-xs font-bold uppercase tracking-widest text-amber-700">Sample preview — not a valid certificate</p>
          </div>
        </article>
      </div>

    </section>
  );
}

function SummaryCard({ title, value, text }) {
  return (
    <article className="rounded-2xl border border-slate-200 p-6">
      <h4 className="font-bold text-blue-700">{title}</h4>
      <p className="mt-3 text-xl font-bold text-slate-900">{value}</p>
      <p className="mt-3 leading-7 text-slate-600">{text}</p>
    </article>
  );
}
