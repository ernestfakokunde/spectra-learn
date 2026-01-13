
export interface Topic {
  slug: string;
  title: string;
  description: string;
  videoUrl?: string;
  pdfUrl?: string;
  learningObjectives: string[];
  duration?: string;
}

export interface Level {
  slug: string;
  title: string;
  description: string;
  order: number;
  topics: Topic[];
}

export interface TrackData {
  trackSlug: string;
  title: string;
  levels: Level[];
}

export const frontendData: TrackData = {
  trackSlug: "frontend-development",
  title: "Frontend Development",
  levels: [
    {
      slug: "level-1-html-fundamentals",
      title: "Level 1: HTML Fundamentals",
      description: "Learn the basics of HTML structure and semantic elements",
      order: 1,
      topics: [
        {
          slug: "introduction-to-html",
          title: "Introduction to HTML",
          description: "Understanding HTML structure, elements, and best practices",
          learningObjectives: [
            "Understand what HTML is and its role in web development",
            "Learn basic HTML syntax and structure",
            "Create your first HTML document",
            "Understand semantic HTML elements"
          ],
          videoUrl: "https://example.com/videos/html-intro",
          pdfUrl: "/pdfs/html-intro.pdf",
          duration: "45 minutes"
        },
        {
          slug: "html-forms-and-inputs",
          title: "HTML Forms and Inputs",
          description: "Create interactive forms with various input types",
          learningObjectives: [
            "Learn different HTML input types",
            "Understand form validation",
            "Create accessible forms",
            "Handle form submissions"
          ],
          videoUrl: "https://example.com/videos/html-forms",
          pdfUrl: "/pdfs/html-forms.pdf",
          duration: "60 minutes"
        }
      ]
    },
    {
      slug: "level-2-css-styling",
      title: "Level 2: CSS Styling",
      description: "Master CSS for beautiful and responsive designs",
      order: 2,
      topics: [
        {
          slug: "css-basics-and-selectors",
          title: "CSS Basics and Selectors",
          description: "Introduction to CSS and different selector types",
          learningObjectives: [
            "Understand CSS syntax and structure",
            "Learn CSS selectors",
            "Apply styles to HTML elements",
            "Understand CSS specificity"
          ],
          videoUrl: "https://example.com/videos/css-basics",
          pdfUrl: "/pdfs/css-basics.pdf",
          duration: "50 minutes"
        }
      ]
    },
    {
      slug: "level-3-javascript-basics",
      title: "Level 3: JavaScript Basics",
      description: "Start your journey with JavaScript programming",
      order: 3,
      topics: [
        {
          slug: "javascript-variables-and-data-types",
          title: "JavaScript Variables and Data Types",
          description: "Learn about variables, constants, and JavaScript data types",
          learningObjectives: [
            "Understand JavaScript variables (let, const, var)",
            "Learn primitive data types",
            "Work with arrays and objects",
            "Understand type coercion"
          ],
          videoUrl: "https://example.com/videos/js-variables",
          pdfUrl: "/pdfs/js-variables.pdf",
          duration: "55 minutes"
        }
      ]
    }
  ]
};

