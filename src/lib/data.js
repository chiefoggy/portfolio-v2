export const PROJECTS = [
    {
        title: 'Autonomous Feeding Robot',
        description: `1st Place Overall at the Hebbian Robotics x Google DeepMind RUA Hackathon. Built an SO-101 robotic arm with MediaPipe, OpenCV, Gemini 4 & MuJoCo visual servoing that picks up food and safely delivers a bite hands-free when you open your mouth.`,
        tags: ['1st Place', 'Robotics', 'Gemini 4 · MuJoCo'],
        category: 'AI / Robotics',
        image: '/assets/rua-hackathon-team.jpg',
        images: [
            {
                src: '/assets/rua-hackathon-team.jpg',
                caption: '1st Place Overall — Hebbian Robotics x Google DeepMind RUA Hackathon',
            },
            {
                src: '/assets/rua-hackathon-arm.jpg',
                caption: 'SO-101 robotic arm picking up a fry during live testing',
            },
            {
                src: '/assets/rua-hackathon-table.jpg',
                caption: 'Team table & setup during the RUA Hackathon',
            },
        ],
        githubLink: 'https://github.com/XuanHanTan/snackers-rua-hackathon-2026',
        demoLink: 'https://www.linkedin.com/feed/update/urn:li:activity:7533319267933454336/',
        demoLabel: 'LinkedIn Post',
    },
    {
        title: 'Rewind',
        description: `A 3D web app that brings Singapore's history to life.`,
        tags: ['Hackathon', 'Web', '3D'],
        category: 'Web Dev',
        image: '/assets/rewind-homepage.jpg',
        githubLink: 'https://github.com/SY-Chai/HacknRoll2026',
        demoLink: 'https://hacknroll26-rewind.vercel.app/',
        demoLabel: 'Live Demo',
    },
];

export const CATEGORIES = ['All Projects', 'AI / Robotics', 'Web Dev'];
