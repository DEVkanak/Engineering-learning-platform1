const express = require('express');
const Anthropic = require('@anthropic-ai/sdk');
const Course = require('../models/Course');

const router = express.Router();

// POST /api/roadmap/generate
router.post('/generate', async (req, res) => {
  try {
    const { branch, level, careerGoal, weeklyHours } = req.body;

    if (!branch || !level || !careerGoal || !weeklyHours) {
      return res.status(400).json({ message: 'All fields are required: branch, level, careerGoal, weeklyHours' });
    }

    // Fetch platform courses for this branch
    const platformCourses = await Course.find({ branch })
      .select('title difficulty duration description')
      .lean();

    const courseList = platformCourses.map(c => `- ${c.title} (${c.difficulty}, ${c.duration})`).join('\n');

    // Check if Claude API key is configured
    if (!process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_API_KEY === 'your_claude_api_key_here') {
      // Return a fallback roadmap
      const fallback = generateFallbackRoadmap(branch, level, careerGoal, weeklyHours, platformCourses);
      return res.json(fallback);
    }

    const client = new Anthropic.default({ apiKey: process.env.ANTHROPIC_API_KEY });

    const prompt = `You are an expert career counselor for engineering students. Generate a personalized learning roadmap.

Student Profile:
- Engineering Branch: ${branch}
- Current Level: ${level}
- Career Goal: ${careerGoal}
- Available Study Time: ${weeklyHours} hours per week

Available courses on our platform:
${courseList}

Generate a structured JSON learning roadmap with 6-8 steps. Each step should have:
- stepNumber (int)
- title (string) - the skill/topic to learn
- description (string) - brief explanation of why this step matters
- estimatedWeeks (int) - estimated completion time based on ${weeklyHours} hrs/week
- matchedCourse (string or null) - title of a matching course from the platform list above, or null if no match

Respond ONLY with valid JSON in this format:
{
  "roadmapTitle": "string",
  "totalEstimatedWeeks": number,
  "steps": [
    {
      "stepNumber": 1,
      "title": "string",
      "description": "string",
      "estimatedWeeks": number,
      "matchedCourse": "string or null"
    }
  ]
}`;

    const message = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1500,
      messages: [{ role: 'user', content: prompt }],
    });

    const responseText = message.content[0].text;
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);

    if (!jsonMatch) {
      throw new Error('Failed to parse AI response');
    }

    const roadmap = JSON.parse(jsonMatch[0]);
    res.json(roadmap);
  } catch (error) {
    console.error('Roadmap generation error:', error.message);
    res.status(500).json({ message: 'Failed to generate roadmap', error: error.message });
  }
});

function generateFallbackRoadmap(branch, level, careerGoal, weeklyHours, courses) {
  const weeksPerStep = Math.max(2, Math.ceil(10 / (weeklyHours / 5)));

  const roadmapTemplates = {
    'Computer Science': [
      { title: 'Programming Fundamentals', description: 'Master core programming concepts with Python or C++. Build a solid foundation in data types, control flow, and functions.' },
      { title: 'Data Structures & Algorithms', description: 'Learn essential data structures (arrays, trees, graphs) and algorithmic thinking for problem-solving.' },
      { title: 'Mathematics for CS', description: 'Study discrete mathematics, linear algebra, and probability — the mathematical pillars of computer science.' },
      { title: 'Database Systems', description: 'Understand relational and NoSQL databases, SQL queries, and data modeling techniques.' },
      { title: 'Software Engineering', description: 'Learn software development lifecycle, design patterns, version control, and collaborative development.' },
      { title: 'Specialization & Projects', description: `Focus on ${careerGoal}-specific skills and build real-world portfolio projects.` },
    ],
    'Mechanical Engineering': [
      { title: 'Engineering Mathematics', description: 'Master calculus, differential equations, and numerical methods used in mechanical engineering analysis.' },
      { title: 'Engineering Mechanics', description: 'Study statics, dynamics, and strength of materials — the foundation of mechanical design.' },
      { title: 'Thermodynamics & Heat Transfer', description: 'Understand energy systems, heat engines, and thermal management in engineering applications.' },
      { title: 'Machine Design', description: 'Learn mechanical design principles, mechanism analysis, and CAD/CAM tools.' },
      { title: 'Manufacturing Processes', description: 'Study modern manufacturing methods including CNC, 3D printing, and quality control.' },
      { title: 'Specialization & Projects', description: `Build expertise toward ${careerGoal} through advanced coursework and hands-on projects.` },
    ],
    'Civil Engineering': [
      { title: 'Engineering Mathematics', description: 'Build proficiency in calculus, linear algebra, and numerical analysis for structural computations.' },
      { title: 'Structural Analysis', description: 'Learn to analyze forces, moments, and stress distributions in beams, trusses, and frames.' },
      { title: 'Geotechnical Engineering', description: 'Study soil mechanics, foundation design, and earth-retaining structures.' },
      { title: 'Transportation Engineering', description: 'Understand highway design, traffic flow analysis, and transportation planning.' },
      { title: 'Construction Management', description: 'Learn project planning, scheduling (CPM/PERT), cost estimation, and contract management.' },
      { title: 'Specialization & Projects', description: `Develop domain expertise in ${careerGoal} with real-world design projects.` },
    ],
    'Chemical Engineering': [
      { title: 'Chemistry & Mathematics', description: 'Strengthen foundations in organic/physical chemistry and engineering mathematics.' },
      { title: 'Chemical Process Calculations', description: 'Learn material and energy balances, stoichiometry, and process flow analysis.' },
      { title: 'Thermodynamics', description: 'Study chemical engineering thermodynamics, phase equilibria, and reaction energetics.' },
      { title: 'Transport Phenomena', description: 'Master fluid mechanics, heat transfer, and mass transfer operations.' },
      { title: 'Reaction Engineering', description: 'Understand reactor design, kinetics, and catalysis for industrial processes.' },
      { title: 'Specialization & Projects', description: `Focus on ${careerGoal} through advanced electives and process design projects.` },
    ],
    'Electrical Engineering': [
      { title: 'Circuit Analysis', description: 'Master DC/AC circuit theory, network theorems, and circuit simulation tools.' },
      { title: 'Electromagnetic Theory', description: 'Study Maxwell\'s equations, wave propagation, and electromagnetic field applications.' },
      { title: 'Power Systems', description: 'Learn power generation, transmission, distribution, and protection systems.' },
      { title: 'Control Systems', description: 'Understand feedback systems, stability analysis, and controller design techniques.' },
      { title: 'Electrical Machines', description: 'Study transformers, motors, generators, and power electronic converters.' },
      { title: 'Specialization & Projects', description: `Develop skills for ${careerGoal} through advanced projects and industry applications.` },
    ],
    'Electronics Engineering': [
      { title: 'Electronic Devices & Circuits', description: 'Learn semiconductor physics, diodes, transistors, and basic amplifier circuits.' },
      { title: 'Digital Electronics', description: 'Master logic gates, combinational/sequential circuits, and FPGA/ASIC design basics.' },
      { title: 'Signals & Systems', description: 'Study signal analysis, Fourier/Laplace transforms, and system characterization.' },
      { title: 'Communication Systems', description: 'Understand modulation techniques, antenna theory, and wireless communication protocols.' },
      { title: 'Embedded Systems', description: 'Learn microcontroller programming, IoT protocols, and real-time system design.' },
      { title: 'Specialization & Projects', description: `Build expertise toward ${careerGoal} with advanced coursework and hardware/software projects.` },
    ],
  };

  const steps = (roadmapTemplates[branch] || roadmapTemplates['Computer Science']).map((step, i) => {
    const matchedCourse = courses.find(c =>
      c.title.toLowerCase().includes(step.title.toLowerCase().split(' ')[0]) ||
      step.title.toLowerCase().includes(c.title.toLowerCase().split(' ')[0])
    );

    return {
      stepNumber: i + 1,
      title: step.title,
      description: step.description,
      estimatedWeeks: weeksPerStep,
      matchedCourse: matchedCourse ? matchedCourse.title : null,
    };
  });

  return {
    roadmapTitle: `${careerGoal} — Learning Roadmap`,
    totalEstimatedWeeks: steps.length * weeksPerStep,
    steps,
  };
}

module.exports = router;
