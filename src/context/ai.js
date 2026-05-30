import courses from '../components/data/courses';
import quizzes from '../components/data/quizzes';

const COURSE_KNOWLEDGE = {};
courses.forEach((course) => {
  COURSE_KNOWLEDGE[course.id] = {
    title: course.title,
    category: course.category,
    level: course.level,
    lessons: course.lessons.map((l) => l.title),
    instructor: course.instructor.name,
    description: course.description,
  };
});

function findRelevantCourse(message) {
  const lower = message.toLowerCase();
  for (const course of courses) {
    if (lower.includes(course.title.toLowerCase())) return course;
    if (lower.includes(course.category.toLowerCase())) return course;
    for (const tag of course.tags) {
      if (lower.includes(tag.toLowerCase())) return course;
    }
  }
  return null;
}

function generateDetailedResponse(message) {
  const lower = message.toLowerCase();

  // Greetings
  if (/^(hi|hello|hey|greetings|howdy|good morning|good evening|good afternoon)/i.test(lower)) {
    const greetings = [
      "Hello! I'm your AI study assistant for NexusLearn. I can help you with:\n\n- Course content and concepts\n- Coding questions and debugging\n- Quiz preparation\n- Study tips and resources\n\nWhat would you like to learn about today?",
      "Hey there! Welcome to NexusLearn's AI assistant. I know about all our courses including React, TypeScript, Python, AWS, DevOps, Design Systems, Rust, and React Native. What interests you?",
      "Hi! I'm here to help you succeed in your learning journey. Ask me about any course topic, coding problem, or study strategy!",
    ];
    return greetings[Math.floor(Math.random() * greetings.length)];
  }

  // React specific
  if (/react|component|hook|usestate|useeffect|jsx|props|context|redux|render|virtual dom/i.test(lower)) {
    const course = courses.find((c) => c.id === '1');
    if (lower.includes('compound component')) {
      return "Compound Components is a pattern where a parent component implicitly shares state with its children. Example:\n\n```jsx\n<Select value={value} onChange={setValue}>\n  <Select.Option value=\"a\">Option A</Select.Option>\n  <Select.Option value=\"b\">Option B</Select.Option>\n</Select>\n```\n\nThe Select parent manages state, and Option children access it through Context. This gives consumers flexible composition without prop drilling.\n\nWant to learn more? Check out Lesson 2 in our Advanced React Patterns course!";
    }
    if (lower.includes('render prop')) {
      return "Render Props is a pattern where a component takes a function as a prop that returns a React element:\n\n```jsx\n<Mouse render={({ x, y }) => (\n  <h1>Mouse at {x}, {y}</h1>\n)} />\n```\n\nThis gives the consumer full control over rendering while the component handles the logic. It's covered in Lesson 3 of the Advanced React course!";
    }
    if (lower.includes('useeffect') || lower.includes('effect')) {
      return "useEffect runs side effects after render. Key rules:\n\n1. **Dependencies array** - Include all values from the component scope that the effect uses\n2. **Cleanup function** - Return a function to clean up (unsubscribe, clear timers)\n3. **Empty array []** - Runs only on mount\n4. **No array** - Runs after every render\n\n```jsx\nuseEffect(() => {\n  const subscription = subscribe();\n  return () => subscription.unsubscribe();\n}, [dependency]);\n```\n\nMissing dependencies cause stale closures. Extra dependencies cause over-fetching.";
    }
    if (lower.includes('custom hook')) {
      return "Custom Hooks extract reusable stateful logic:\n\n```jsx\nfunction useWindowSize() {\n  const [size, setSize] = useState(window.innerWidth);\n  useEffect(() => {\n    const handler = () => setSize(window.innerWidth);\n    window.addEventListener('resize', handler);\n    return () => window.removeEventListener('resize', handler);\n  }, []);\n  return size;\n}\n```\n\nRules: Name starts with 'use', can call other Hooks, must be at top level. Covered in Lesson 4 of Advanced React Patterns!";
    }
    if (lower.includes('context')) {
      return "Context API solves prop drilling by sharing values across the tree:\n\n```jsx\nconst ThemeContext = createContext('dark');\n\nfunction App() {\n  return (\n    <ThemeContext.Provider value=\"dark\">\n      <Toolbar />\n    </ThemeContext.Provider>\n  );\n}\n\nfunction Toolbar() {\n  const theme = useContext(ThemeContext);\n  return <Button theme={theme} />;\n}\n```\n\nBest practices: Keep contexts small, consider splitting by concern, and use with useMemo for performance. See Lesson 6 in the React course!";
    }
    return `Great question about React! Our **Advanced React Patterns & Architecture** course covers this in depth. Here are the key topics:\n\n${course.lessons.slice(0, 5).map((l, i) => `${i + 1}. ${l.title}`).join('\n')}\n\nThe course is taught by ${course.instructor.name} (${course.instructor.title}). Would you like me to explain any specific React concept?`;
  }

  // TypeScript specific
  if (/typescript|type|generic|interface|enum|type guard|infer|conditional type|satisfies/i.test(lower)) {
    const course = courses.find((c) => c.id === '2');
    if (lower.includes('generic')) {
      return "TypeScript Generics create reusable type-safe components:\n\n```typescript\nfunction identity<T>(arg: T): T {\n  return arg;\n}\n\n// Usage\nconst result = identity<string>('hello');\nconst num = identity<number>(42);\n```\n\n**Generic Constraints:**\n```typescript\nfunction getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}\n```\n\nThis ensures type safety while maintaining flexibility. Covered in Lesson 2 of the TypeScript course!";
    }
    if (lower.includes('infer')) {
      return "The `infer` keyword extracts types within conditional types:\n\n```typescript\ntype ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;\n\n// ReturnType<() => string> = string\n// ReturnType<() => number> = number\n```\n\nIt's like pattern matching for types - you 'infer' a type from a constraint. Very powerful for extracting types from complex structures. See the TypeScript course for more!";
    }
    return `TypeScript is a powerful topic! Our **Full-Stack TypeScript Mastery** course covers:\n\n${course.lessons.slice(0, 5).map((l, i) => `${i + 1}. ${l.title}`).join('\n')}\n\nTaught by ${course.instructor.name}. What specific TypeScript concept would you like explained?`;
  }

  // Python / Data Science
  if (/python|numpy|pandas|data.?frame|machine.?learning|ml|pytorch|data.?science|matplotlib|scikit/i.test(lower)) {
    const course = courses.find((c) => c.id === '3');
    if (lower.includes('pandas') || lower.includes('dataframe')) {
      return "Pandas DataFrames are the core data structure for data analysis:\n\n```python\nimport pandas as pd\n\n# Create DataFrame\ndf = pd.DataFrame({'name': ['Alice', 'Bob'], 'age': [25, 30]})\n\n# Common operations\ndf.describe()    # Summary statistics\ndf[df['age'] > 25]  # Filter\ndf.groupby('name').mean()  # Group by\ndf.merge(other_df, on='key')  # Join\n```\n\nKey methods: read_csv(), head(), info(), value_counts(), pivot_table(). Covered in Lesson 3 of the Python Data Science course!";
    }
    if (lower.includes('numpy')) {
      return "NumPy provides efficient n-dimensional arrays:\n\n```python\nimport numpy as np\n\narr = np.array([1, 2, 3, 4, 5])\narr2d = np.zeros((3, 4))  # 3x4 array of zeros\n\n# Broadcasting\narr * 2  # Multiply all elements\narr + np.array([10, 20, 30, 40, 50])  # Element-wise\n\n# Useful functions\nnp.mean(arr), np.std(arr), np.sum(arr)\nnp.reshape(arr, (5, 1))\n```\n\nBroadcasting lets you operate on arrays of different shapes. See Lesson 2 in the Python course!";
    }
    return `Python for Data Science is a great field! Our course covers:\n\n${course.lessons.slice(0, 5).map((l, i) => `${i + 1}. ${l.title}`).join('\n')}\n\nWith ${course.students.toLocaleString()} students enrolled. What Python topic would you like to dive into?`;
  }

  // Cloud / AWS
  if (/aws|cloud|ec2|lambda|s3|serverless|dynamodb|vpc|iam/i.test(lower)) {
    const course = courses.find((c) => c.id === '4');
    return `AWS and cloud architecture are essential skills! Our **Cloud Architecture with AWS** course covers:\n\n${course.lessons.slice(0, 5).map((l, i) => `${i + 1}. ${l.title}`).join('\n')}\n\nKey AWS services: EC2 (compute), S3 (storage), Lambda (serverless), DynamoDB (NoSQL DB), VPC (networking). What specific AWS service would you like to know about?`;
  }

  // DevOps
  if (/docker|kubernetes|k8s|ci.?cd|devops|container|pipeline|github actions/i.test(lower)) {
    const course = courses.find((c) => c.id === '7');
    if (lower.includes('docker')) {
      return "Docker containers package applications with their dependencies:\n\n```dockerfile\nFROM node:18-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm install\nCOPY . .\nEXPOSE 3000\nCMD [\"npm\", \"start\"]\n```\n\n**Key commands:**\n- `docker build -t myapp .`\n- `docker run -p 3000:3000 myapp`\n- `docker-compose up`\n\nDocker ensures consistency across environments. Covered in Lessons 2-3 of the DevOps course!";
    }
    return `DevOps is crucial for modern development! Our course covers:\n\n${course.lessons.slice(0, 5).map((l, i) => `${i + 1}. ${l.title}`).join('\n')}\n\nWhat DevOps topic interests you most?`;
  }

  // Design
  if (/design|figma|ui.?ux|design system|token|component library|accessibility/i.test(lower)) {
    const course = courses.find((c) => c.id === '5');
    return `Design Systems are key to consistent UIs! Our course covers:\n\n${course.lessons.slice(0, 5).map((l, i) => `${i + 1}. ${l.title}`).join('\n')}\n\nKey concepts: Design tokens (variables for colors, spacing, typography), component APIs, accessibility (WCAG), and documentation. What design topic would you like to explore?`;
  }

  // Rust
  if (/rust|ownership|borrow|lifetime|cargo|trait|unsafe/i.test(lower)) {
    const course = courses.find((c) => c.id === '6');
    return `Rust provides memory safety without garbage collection! Our course covers:\n\n${course.lessons.slice(0, 5).map((l, i) => `${i + 1}. ${l.title}`).join('\n')}\n\nKey concepts: Ownership (each value has one owner), Borrowing (references with lifetimes), Traits (like interfaces), Pattern Matching. What Rust concept would you like explained?`;
  }

  // Mobile / React Native
  if (/react native|mobile|ios|android|expo|native module|app/i.test(lower)) {
    const course = courses.find((c) => c.id === '8');
    return `React Native lets you build mobile apps with React! Our course covers:\n\n${course.lessons.slice(0, 5).map((l, i) => `${i + 1}. ${l.title}`).join('\n')}\n\nYou write React code that renders native iOS/Android components. Great for cross-platform development! What mobile topic interests you?`;
  }

  // Quiz / test related
  if (/quiz|test|exam|question|answer|score|practice/i.test(lower)) {
    const availableQuizzes = quizzes.map((q) => `- ${q.title} (${q.difficulty}, ${q.questions.length} questions, +${q.xpReward} XP)`).join('\n');
    return `We have AI-powered quizzes to test your knowledge! Available quizzes:\n\n${availableQuizzes}\n\nEach quiz has multiple choice questions with instant feedback and explanations. You earn XP for completing them! Would you like to try one?`;
  }

  // Course recommendation
  if (/recommend|suggest|which course|what course|best course|start|beginner/i.test(lower)) {
    const recs = courses.filter((c) => c.featured || c.popular).slice(0, 4);
    return `Based on popular demand, here are my top recommendations:\n\n${recs.map((c) => `- **${c.title}** (${c.level}) - ${c.shortDesc} - ${c.rating} stars`).join('\n')}\n\nFor beginners, I'd suggest starting with **Python for Data Science & ML**. For developers, **Advanced React Patterns** is excellent. What area interests you most?`;
  }

  // Help / how to use
  if (/help|how to|guide|tutorial|how do i|how can i/i.test(lower)) {
    return "Here's how to get the most from NexusLearn:\n\n1. **Browse Courses** - Visit /courses to explore all available courses\n2. **Enroll** - Click 'Enroll Now' on any course page\n3. **Watch Lessons** - Lessons unlock sequentially as you complete each one\n4. **Take Quizzes** - Test your knowledge and earn XP\n5. **Track Progress** - Your dashboard shows all your stats\n6. **Earn Certificates** - Complete a course to generate a certificate\n7. **Join Community** - Ask questions and help others\n8. **Chat with Me** - I'm always here to help!\n\nWhat would you like to do first?";
  }

  // Coding / debugging
  if (/code|debug|error|bug|fix|function|variable|syntax|compile|runtime/i.test(lower)) {
    return "I can help with coding questions! Here are some tips:\n\n**Debugging approach:**\n1. Read the error message carefully\n2. Check the line number mentioned\n3. Verify variable names and types\n4. Use console.log to trace values\n5. Check for common issues: typos, missing imports, wrong scope\n\n**Common React errors:**\n- 'Cannot read property of undefined' - Check if data exists before accessing\n- 'is not a function' - Verify the import and method name\n- 'Rendered more hooks than during previous render' - Check hook placement\n\nWhat specific error or coding problem are you facing?";
  }

  // Default - try to be helpful
  const relevantCourse = findRelevantCourse(message);
  if (relevantCourse) {
    return `That relates to **${relevantCourse.title}**! Here's what the course covers:\n\n${relevantCourse.lessons.slice(0, 5).map((l, i) => `${i + 1}. ${l.title}`).join('\n')}\n\n${relevantCourse.description}\n\nWould you like me to explain any specific concept from this course?`;
  }

  return "I'd love to help! I'm most knowledgeable about our course topics:\n\n- **React** - Components, Hooks, Patterns\n- **TypeScript** - Generics, Types, Full-Stack\n- **Python** - Data Science, ML, NumPy, Pandas\n- **AWS** - Cloud Architecture, Serverless\n- **DevOps** - Docker, Kubernetes, CI/CD\n- **Design** - Figma, Design Systems, UI/UX\n- **Rust** - Systems Programming\n- **React Native** - Mobile Development\n\nTry asking about a specific topic, or I can recommend a course for you!";
}

export function getAIResponse(message) {
  return new Promise((resolve) => {
    const response = generateDetailedResponse(message);
    const delay = 600 + Math.random() * 800;
    setTimeout(() => resolve(response), delay);
  });
}

export function getAIRecommendations(enrolledIds, completedIds, searchHistory) {
  const enrolled = new Set(enrolledIds || []);
  const completed = new Set(completedIds || []);

  const recommendations = courses
    .filter((c) => !enrolled.has(c.id))
    .map((course) => {
      let score = 0;
      if (course.featured) score += 3;
      if (course.popular) score += 2;
      score += course.rating;
      score += Math.log(course.students + 1) * 0.5;
      return { ...course, aiScore: Math.round(score * 10) / 10 };
    })
    .sort((a, b) => b.aiScore - a.aiScore)
    .slice(0, 4);

  return recommendations;
}

export function generateQuizQuestions(courseId, lessonId) {
  const course = courses.find((c) => c.id === courseId);
  if (!course) return [];

  return [
    {
      id: `gen-${Date.now()}-1`,
      question: `What is a key concept covered in "${course.title}"?`,
      options: [
        'Understanding core principles and best practices',
        'Memorizing syntax without understanding',
        'Skipping fundamentals to advanced topics',
        'Avoiding hands-on practice',
      ],
      correct: 0,
      explanation: `Understanding core principles and best practices is essential for mastering ${course.category}.`,
    },
    {
      id: `gen-${Date.now()}-2`,
      question: `Why is ${course.category} important for developers?`,
      options: [
        'It is not relevant anymore',
        'It provides essential skills for building modern applications',
        'It is only for senior engineers',
        'It replaces the need for all other skills',
      ],
      correct: 1,
      explanation: `${course.category} provides essential skills for building modern, scalable applications.`,
    },
    {
      id: `gen-${Date.now()}-3`,
      question: `What level is "${course.title}" designed for?`,
      options: [
        'Only experts',
        'Only beginners',
        `${course.level} level learners`,
        'All levels equally',
      ],
      correct: 2,
      explanation: `This course is designed for ${course.level.toLowerCase()} level learners to build progressive mastery.`,
    },
  ];
}

export function summarizeNotes(text) {
  if (!text || text.trim().length === 0) return null;

  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
  const keyPoints = sentences.slice(0, 3).map((s) => s.trim());
  const summary = keyPoints.join(' ');
  const flashcards = keyPoints.map((point, i) => ({
    id: `fc-${i}`,
    front: `Key Point ${i + 1}`,
    back: point,
  }));

  return { summary, keyPoints, flashcards };
}
