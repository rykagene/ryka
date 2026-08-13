export const projects = [
  {
    slug: 'kalao',
    name: 'Kalao',
    meta: 'Hackathon · Product Design · Development',
    screen: 'feed',
    featured: true,

    blurb:
      'A real-time, IoT-powered flood navigation platform that helps people see flooding conditions and make safer route decisions.',

    hackathon: {
      event: '7th Philippine Startup Challenge',
      constraint: 'Hackathon sprint',
      role: 'UX Designer & Frontend Developer',
      contribution:
        'Contributed to field research, UX flows, interface design, and prototype development.',
    },

    media: {
      featured: false,
      outlet: '',
      description: '',
      url: '#',
    },

    story: [
      {
        label: 'Problem',
        note:
          'Flooding can make roads inaccessible within minutes, while forecasts rarely show what is happening at street level.',
      },
      {
        label: 'Idea',
        note:
          'A “Waze for flooding” that uses IoT sensors to show live road conditions and help people choose safer routes.',
      },
      {
        label: 'Build',
        note:
          'Explored IoT sensors, devices, and algorithms before building a real-time flood monitoring concept.',
      },
      {
        label: 'Pitch',
        note:
          'Presented the concept for flood-prone communities in Hagonoy, Bulacan and placed 1st Runner-Up.',
      },
    ],

    overview: {
      type: 'Hackathon Product · UX + Frontend + IoT',
      timeline: 'Hackathon sprint',
      role: 'UX Designer & Frontend Developer',
      team: 'Multidisciplinary hackathon team',
      tools:
        'Figma · IoT Sensors · Frontend Development · Data/Algorithm Exploration',
      summary:
        'A real-time, IoT-powered flood navigation platform for flood-prone communities.',
    },

    problem: {
      what:
        'Flooding can change road accessibility within minutes. Weather forecasts may indicate heavy rain, but they cannot always show which roads are flooded right now.\n\nKalao asks: “What if flood conditions could be monitored and navigated like traffic?”',

      who:
        'Designed initially for residents, commuters, and motorists in Hagonoy, Bulacan, where flooding is a recurring problem.\n\nThe goal is to answer not just “Is this area flood-prone?” but “Is this route flooded right now?”',

      why:
        'Flooding can come from rainfall, waterways, drainage issues, or infrastructure failures. We wanted to turn live environmental data into information people could act on.',
    },

    understanding: {
      note:
        'With limited time for formal research, we focused on field observation and rapid technical exploration.',
      points: [
        'Visited flood-prone areas in Hagonoy.',
        'Explored suitable IoT sensors and monitoring approaches.',
        'Identified the need to connect flood data directly to route decisions.',
      ],
    },

    experience: {
      decisions: [
        {
          title: 'Think like a navigation app',
          why:
            'People already understand maps and traffic conditions. We applied the same mental model to flooding: live data → road conditions → route decisions.',
        },
        {
          title: 'Use live IoT data',
          why:
            'Sensors could provide localized information without relying entirely on manual reports, while also detecting flooding caused by infrastructure issues.',
        },
      ],
    },

    iteration: {
      steps: [
        {
          label: 'Field exploration',
          note:
            'Observed flood-prone areas and identified opportunities for live monitoring.',
        },
        {
          label: 'Concept',
          note:
            'Explored how IoT data could translate into useful flood information.',
        },
        {
          label: 'Navigation',
          note:
            'Shifted from a monitoring dashboard to a navigation-focused experience.',
        },
        {
          label: 'Final',
          note:
            'Presented a map-based concept showing how live flood data could support route decisions.',
        },
      ],
    },

    finalDesign: {
      screens: [
        {
          variant: 'feed',
          caption:
            'Live map view showing current flooding conditions.',
        },
        {
          variant: 'detail',
          caption:
            'Detailed information about an affected road or location.',
        },
        {
          variant: 'form',
          caption:
            'Core interaction supporting the flood-information experience.',
        },
      ],
    },

    outcome: {
      achieved:
        'Built an IoT-powered flood monitoring and navigation concept that turns environmental data into actionable route information.',

      recognition:
        '1st Runner-Up — 7th Philippine Startup Challenge',

      learned:
        'Complex technology becomes more useful when translated into a familiar mental model. Users do not need to understand the sensors or algorithms; they need to understand what the data means for their next decision.',

      improve:
        'With more time, I would validate the experience with residents, commuters, and motorists in Hagonoy, focusing on flood severity, route recommendations, data freshness, and trust in sensor-generated information.',
    },
  },

  {
    slug: 'ct',
    name: 'Communitask',
    meta: 'Hackathon · UX/UI · Product Development',
    screen: 'dashboard',
    featured: true,

    blurb:
      'A community-driven marketplace connecting Filipinos who need small tasks done with people who can provide those services.',

    hackathon: {
      event:
        'START Hackathon · ICT Hub Programming Competition',
      constraint: '3-day hackathon',
      role: 'UX/UI Designer & Developer',
      contribution:
        'Contributed to product ideation, UX flows, interface design, development, and pitching.',
      links: {
        figma: 'https://www.figma.com/design/bAJ8XE300euSffHQZI1Evz/CommuniTask?node-id=0-1&node-type=canvas&t=lRyWqYCX5rUzTAJL-0',
        repo: 'https://github.com/OpenSoars-Group/New-CommuniTask',
      },
    },

    story: [
      {
        label: 'Problem',
        note:
          'People need help with small everyday tasks, while others have skills and time they could turn into income.',
      },
      {
        label: 'Idea',
        note:
          'A micro-services marketplace where users can post tasks and connect with people who can help.',
      },
      {
        label: 'Build',
        note:
          'Designed and built the core marketplace experience within a three-day hackathon.',
      },
      {
        label: 'Impact',
        note:
          'Won multiple competitions, entered incubation, and gained potential LGU adoption interest.',
      },
    ],

    overview: {
      type: 'Hackathon Product · UX/UI + Development',
      timeline: '3 days',
      role: 'UX/UI Designer & Developer',
      team: 'Multidisciplinary hackathon team',
      tools: 'Figma · Frontend Development · Product Prototyping',
      summary:
        'A micro-services marketplace connecting Filipinos who need help with people who can provide it.',
    },

    problem: {
      what:
        'Small tasks are often exchanged informally through personal networks. People who need help may struggle to find someone available, while people willing to do the work may have no easy way to find opportunities.',

      who:
        'Two groups: people looking for help with everyday tasks and people looking for accessible ways to earn through their skills and time.',

      why:
        'We saw an opportunity to make informal micro-services easier to discover and exchange through a simple community marketplace.',
    },

    understanding: {
      note:
        'The three-day timeline limited formal research, so we focused on understanding both sides of the marketplace and rapidly validating the core concept.',
      points: [
        'Designed for both service seekers and service providers.',
        'Focused on tasks rather than traditional job categories.',
        'Prioritized the simplest path from request to service.',
      ],
    },

    experience: {
      decisions: [
        {
          title: 'Design around tasks',
          why:
            'Users could describe what they needed instead of fitting themselves into formal job categories.',
        },
        {
          title: 'Prioritize the marketplace core',
          why:
            'With only three days, we focused on task posting and service discovery instead of building secondary features.',
        },
      ],
    },

    iteration: {
      steps: [
        {
          label: 'Concept',
          note:
            'Defined the gap between people needing help and people offering services.',
        },
        {
          label: 'Marketplace',
          note:
            'Mapped the experience for both sides of the platform.',
        },
        {
          label: 'Rapid build',
          note:
            'Focused development on task posting and service discovery.',
        },
        {
          label: 'Final',
          note:
            'Pitched Communitask as a community-focused micro-services platform.',
        },
      ],
    },

    finalDesign: {
      screens: [
        {
          variant: 'dashboard',
          caption:
            'Marketplace view for discovering available tasks and services.',
        },
        {
          variant: 'detail',
          caption:
            'Task details showing the information needed to respond to a request.',
        },
      ],
    },

    outcome: {
      achieved:
        'Built a working micro-services marketplace in three days and continued developing the concept beyond the competition through incubation.',

      recognition:
        'Champion — ICT Hub Programming Competition\n1st Runner-Up — START Hackathon\nUnderwent incubation\nPotential adaptation by Malolos City LGU\nFeatured on GMA News and local television',

      learned:
        'A marketplace must create value for both sides. The project also taught me to think beyond a hackathon prototype toward adoption, trust, scalability, and real-world implementation.',

      improve:
        'I would validate trust, pricing, reviews, communication, and transaction safety with real users, then work with LGU stakeholders to adapt the platform to local processes.',
    },
  },

  {
    slug: 'meconium',
    name: 'Meconium',
    meta: 'Hackathon · UX/UI · Product Development',
    screen: 'detail',
    featured: true,

    blurb:
      'An AI-assisted mobile experience that helps parents track and understand visual changes in their baby’s stool.',

    hackathon: {
      event: 'Samsung Create 2023',
      constraint: 'Hackathon competition',
      role: 'UX/UI Designer & Developer',
      contribution:
        'Contributed to problem framing, UX flows, interface design, development, and integration of the image-recognition capability.',
      links: {
        figma: 'https://www.figma.com/design/AaFYzDXWgyLz3bbyTkyHrt/Meconium-Prototype?node-id=0-1&node-type=canvas&t=3nqzyHuMxuLjz8ME-0',
      },
    },

    story: [
      {
        label: 'Problem',
        note:
          'Parents can become uncertain when they notice changes in their baby’s stool.',
      },
      {
        label: 'Idea',
        note:
          'An AI-assisted experience that uses image recognition to help parents understand visual patterns.',
      },
      {
        label: 'Build',
        note:
          'Built and trained image-recognition models and connected them to a simplified mobile experience.',
      },
      {
        label: 'Pitch',
        note:
          'Presented the concept as an applied AI solution for a recurring parental concern and won Samsung Create 2023.',
      },
    ],

    overview: {
      type: 'Hackathon Product · UX/UI + AI',
      timeline: 'Hackathon competition',
      role: 'UX/UI Designer & Developer',
      team: 'Multidisciplinary hackathon team',
      tools:
        'Figma · Machine Learning · Image Recognition · Frontend Development',
      summary:
        'An AI-assisted mobile experience designed to reduce uncertainty around visual changes in infant stool.',
    },

    problem: {
      what:
        'Changes in a baby’s stool can leave parents wondering whether what they see is normal. Searching for answers online can be overwhelming, especially when parents are unfamiliar with medical terminology.',

      who:
        'Designed primarily for parents and caregivers of infants who want an easier way to understand visual changes they observe.',

      why:
        'We saw an opportunity to make a sensitive and confusing topic more visual and approachable through image recognition and a simple mobile experience.',
    },

    understanding: {
      note:
        'Because of the health-related context, we focused on reducing uncertainty rather than positioning the product as a diagnostic tool.',
      points: [
        'Parents may struggle to describe visual changes using technical terminology.',
        'An image-first interaction could reduce that burden.',
        'AI output needed to be translated into simple, understandable information.',
        'The concept should complement—not replace—professional medical guidance.',
      ],
    },

    experience: {
      decisions: [
        {
          title: 'Image-first interaction',
          why:
            'An image is more intuitive than asking users to describe unfamiliar visual characteristics.',
        },
        {
          title: 'AI as an assistant',
          why:
            'We focused on making model output understandable rather than exposing the complexity of the underlying technology.',
        },
      ],
    },

    iteration: {
      steps: [
        {
          label: 'Problem framing',
          note:
            'Defined parental uncertainty as the core problem.',
        },
        {
          label: 'Experience',
          note:
            'Explored an image-based interaction for easier input.',
        },
        {
          label: 'Model',
          note:
            'Built and trained image-recognition models.',
        },
        {
          label: 'Final',
          note:
            'Connected the AI capability to a simplified mobile experience.',
        },
      ],
    },

    finalDesign: {
      screens: [
        {
          variant: 'detail',
          caption:
            'Visual result experience translating image-recognition output into understandable information.',
        },
        {
          variant: 'form',
          caption:
            'Image-based input that provides the model with the information it needs.',
        },
      ],
    },

    outcome: {
      achieved:
        'Built and trained image-recognition models and translated them into a mobile product concept focused on reducing parental uncertainty.',

      recognition:
        'Champion — Samsung Create 2023',

      learned:
        'The strongest AI products are not necessarily the ones that expose the most technology. They are the ones that translate complex capabilities into something meaningful for the user.',

      improve:
        'I would validate the experience with parents and healthcare professionals, expand the training dataset, test real-world model performance, and establish clearer safety boundaries.',
    },
  },

  {
    slug: 'soar',
    name: 'SOAR: Capstone System',
    meta: 'Capstone · System Design · 3D Visualization',
    screen: 'detail',
    featured: true,

    blurb:
      'A Seat-Occupancy and Reservation System using RFID Technology and 3D Visualization for Bulacan State University E-Library (Team Project).',

    hackathon: {
      event: 'Undergraduate Capstone Project',
      constraint: 'Full capstone timeline',
      role: 'Full-Stack Developer & UX Designer',
      contribution:
        'Contributed to system architecture, 3D visualization, RFID integration, and user experience design.',
      links: {
        repo: 'https://github.com/Janniel/3D-Reservation-System',
      },
    },

    media: {
      featured: false,
      outlet: '',
      description: '',
      url: '#',
    },

    story: [
      {
        label: 'Problem',
        note:
          'Library patrons struggled to find available seats and reserve spots in advance.',
      },
      {
        label: 'Idea',
        note:
          'A 3D visualization system using RFID technology to display real-time seat occupancy and enable reservations.',
      },
      {
        label: 'Build',
        note:
          'Integrated RFID sensors, developed 3D visualization interface, and created a functional reservation system.',
      },
      {
        label: 'Result',
        note:
          'Successfully demonstrated at capstone defense and gained interest for potential library adoption.',
      },
    ],

    overview: {
      type: 'Capstone Project · Full-Stack + 3D Visualization',
      timeline: 'Full academic year',
      role: 'Full-Stack Developer & UX Designer',
      team: 'Capstone project team',
      tools:
        'React · 3D.js · RFID Technology · Backend Development · Figma',
      summary:
        'A seat reservation system for library spaces using RFID and 3D visualization.',
    },

    problem: {
      what:
        'Students at the Bulacan State University E-Library struggled to find available study spaces and had no way to reserve seats in advance, leading to frustration and inefficient space utilization.',

      who:
        'Designed for university students and library staff managing high-demand study spaces.',

      why:
        'Implementing a smart seat reservation system could improve student experience, optimize space usage, and reduce congestion during peak hours.',
    },

    understanding: {
      note:
        'Conducted field research at the library to understand current space usage patterns and student needs.',
      points: [
        'Observed peak hours and space utilization patterns.',
        'Interviewed students about their frustrations with finding seats.',
        'Mapped library layout and identified ideal sensor placement for RFID.',
      ],
    },

    experience: {
      decisions: [
        {
          title: '3D Visualization for intuitive navigation',
          why:
            'A 3D map of the library layout makes it easier for students to understand available spaces compared to a traditional floor plan.',
        },
        {
          title: 'RFID for accurate occupancy detection',
          why:
            'RFID tags automatically track seat status without requiring manual updates, ensuring data accuracy.',
        },
      ],
    },

    iteration: {
      steps: [
        {
          label: 'Research',
          note:
            'Studied library space usage and identified RFID as an effective occupancy tracking solution.',
        },
        {
          label: 'System design',
          note:
            'Architected the RFID sensor network and backend database to track seat status in real time.',
        },
        {
          label: '3D visualization',
          note:
            'Built an interactive 3D interface allowing students to view seats and make reservations.',
        },
        {
          label: 'Integration',
          note:
            'Connected the visualization frontend to the backend occupancy detection system.',
        },
      ],
    },

    finalDesign: {
      screens: [
        {
          variant: 'detail',
          caption:
            '3D visualization of the library showing real-time seat occupancy.',
        },
        {
          variant: 'form',
          caption:
            'Reservation interface allowing students to book available seats.',
        },
      ],
    },

    outcome: {
      achieved:
        'Built a functional RFID-powered seat reservation system with an intuitive 3D visualization interface.',

      recognition:
        'Best Paper Award at capstone defense. Successfully demonstrated at capstone defense. Thesis titled: SOAR — Seat Occupancy and Reservation System.',

      learned:
        'Integrating hardware (RFID) with software requires careful planning around sensor placement, data pipeline reliability, and real-time system synchronization. User-centered design is critical even for technical systems.',

      improve:
        'With more resources, I would expand the system to handle multiple buildings, integrate mobile notifications, implement user analytics, and conduct extended field testing with real library staff and students.',
    },
  },
];

export const getProject = (slug) =>
  projects.find((p) => p.slug === slug);