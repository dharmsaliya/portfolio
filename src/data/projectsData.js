export const projectsData = {
  "safeguard-ai": {
    title: "SafeGuard AI: Edge-Powered Fall Detection",
    tech: ["Edge AI", "Machine Learning", "IoT Sensors", "Twilio API"],
    github: "https://github.com/dharmsaliya/safeguard-ai", 
    demo: "https://projecthub.arduino.cc/dharmsaliya/afa2026-physicalai-safeguard-ai-d7a80c",
    sections: [
      {
        heading: "Overview",
        content: "Designed a real-time fall detection system processing LSM6DSOX sensor data via Edge AI, integrated with the Twilio API to automate emergency response protocols."
      },
      {
        heading: "Hardware Integration",
        content: "Utilized edge computing principles to ensure the machine learning model could run inference directly on the local microcontroller hardware. This entirely eliminated the latency of cloud-processing during critical emergency situations."
      }
    ]
  },
  "drone-nav": {
    title: "ROS2 Autonomous Drone Navigation",
    tech: ["ROS2", "Gazebo", "C++", "Sensor Fusion"],
    github: "",
    demo: "",
    sections: [
      {
        heading: "Research Focus",
        content: "Engineered an autonomous navigation system for drones using ROS2 and Gazebo, implementing advanced path-planning and obstacle avoidance algorithms."
      },
      {
        heading: "System Architecture",
        content: "Integrated various sensor inputs for robust localization and mapping. The system architecture processes real-time spatial data to maintain situational awareness in dynamic environments."
      },
      {
        heading: "Dynamic Path Planning",
        content: "Implemented advanced obstacle avoidance logic, allowing the UAV to dynamically reroute around unmapped physical obstructions in simulated environments without manual override."
      }
    ]
  },
  "lnn-intrusion": {
    title: "Intrusion Detection via Liquid Neural Networks",
    tech: ["Python", "Deep Learning", "Time-Series Analysis"],
    github: "",
    demo: "",
    sections: [
      {
        heading: "Methodology",
        content: "Researched and implemented continuous-time recurrent neural networks (LNNs) to detect anomalies in highly dynamic, real-time data streams."
      },
      {
        heading: "Why Liquid Neural Networks?",
        content: "Unlike traditional RNNs or LSTMs, LNNs adapt their internal parameters continuously after the training phase. This makes them highly resilient to unpredictable noise and structural changes in live network traffic."
      }
    ]
  },
  "genetic-algorithm": {
    title: "Genetic Algorithm Optimization & Feature Selection",
    tech: ["Genetic Algorithms", "Machine Learning", "Feature Selection", "Optimization Methods"],
    github: "",
    demo: "",
    sections: [
      {
        heading: "Algorithmic Design",
        content: "Researched and implemented a custom Genetic Algorithm integrated with Correlation-based Feature Selection (CFS). Engineered advanced mechanisms including fitness sharing, tournament selection, and adaptive mutation to prevent the model from getting stuck in local optima."
      },
      {
        heading: "Impact & Results",
        content: "Significantly reduced the feature space while maintaining or improving predictive accuracy across test datasets, demonstrating the robust utility of evolutionary algorithms in high-dimensional data environments."
      }
    ]
  },
  "wagon-tracking": {
    title: "Wagon Tracking & Material Volume Estimation",
    tech: ["PyTorch", "OpenCV", "MiDaS (DPT-Hybrid)", "Depth Estimation", "Computer Vision"],
    github: "",
    demo: "",
    sections: [
      {
        heading: "Problem Statement",
        content: "Industrial sites require automated methods to measure the volume of transported materials (like crushed sand) without manual intervention or forcing the transport wagons to stop."
      },
      {
        heading: "Computer Vision Pipeline",
        content: "Developed a robust vision pipeline to detect and track moving wagons in real-time video feeds. Utilized background subtraction and contour detection to isolate the wagons from visually noisy industrial environments."
      },
      {
        heading: "Depth Estimation & Volumetrics",
        content: "Integrated the MiDaS (DPT-Hybrid) model for monocular depth estimation. By calculating the depth map of the wagon's interior, the system algorithmically estimates the physical volume of the loaded material frame-by-frame."
      }
    ]
  },
  "queue-monitoring": {
    title: "Queue Monitoring & Wait Time Prediction",
    tech: ["Machine Learning", "Regression Models", "Feature Engineering", "Node.js", "EJS"],
    github: "https://github.com/dharmsaliya/QueueMonitoringProject",
    demo: "",
    sections: [
      {
        heading: "Predictive Modeling",
        content: "Built a machine learning regression model to accurately predict customer wait times in high-traffic commercial environments."
      },
      {
        heading: "Feature Engineering",
        content: "Engineered specific temporal features (such as time of day and day of the week) and service-related metrics to continuously enhance the reliability of the prediction model against real-world traffic spikes."
      },
      {
        heading: "Full-Stack Dashboard",
        content: "Wrapped the predictive model in a full-stack web application using Node.js and EJS, allowing end-users to view estimated wait times in real-time through a clean, intuitive interface."
      }
    ]
  },
  "foodoo-pos": {
    title: "FOODOO: Cafe Point of Sale System",
    tech: ["React", "Node.js", "Express", "PostgreSQL"],
    github: "https://github.com/dharmsaliya/FOODOO",
    demo: "",
    sections: [
      {
        heading: "Project Goal",
        content: "Develop a comprehensive, scalable point-of-sale system tailored for quick-service restaurants and cafes, executed entirely within a constrained hackathon timeline."
      },
      {
        heading: "Core Features",
        content: "Engineered a full-stack web application featuring streamlined order management, live kitchen display synchronization, and robust payment processing logic."
      },
      {
        heading: "Technical Implementation",
        content: "Built a responsive frontend using React, coupled with a high-performance Node.js/Express backend. Integrated PostgreSQL for reliable transaction logging and relational data management."
      }
    ]
  }
};