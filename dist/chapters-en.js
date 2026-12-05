"use strict";

window.fieldnotesChapterLabels = {
  en: {
    back: "Back to collection",
    imageCredit: "AI-generated illustration",
    externalVideo: "Watch on YouTube",
    video: "YouTube video",
    resource: "View resource",
  },
};

// A record has a title, the relevant fields below, and optional links and blocks.
// Blocks appear in order: { type: "text", text }, { type: "image", src, alt,
// caption }, or { type: "youtube", videoId, title, caption }.
window.fieldnotesChapters = {
  en: {
    education: {
      title: "Education",
      summary: "The subjects, studies, and projects behind an academic journey.",
      intro: "An academic path told through the subjects studied and the projects that brought them into focus.",
      image: "media/education.jpg",
      alt: "Sunlight falls across long tables and shelves of books in a university library",
      caption: "In the reading room",
      essayTitle: "Beyond the syllabus",
      essay: [
        "A course title can tell you what was on the reading list. A margin note or a question carried into a final project can tell you what stayed with the reader.",
        "This is a place for those connections, alongside the degrees and programs that gave them a home.",
      ],
      recordsTitle: "Programs & degrees",
      empty: "Personal degree and institution details are being prepared.",
      fields: { institution: "Institution", degree: "Degree", subject: "Field of study", period: "Dates", project: "Thesis or capstone" },
      records: [],
    },
    research: {
      title: "Research & publications",
      summary: "Research questions, published papers, and the ideas connecting them.",
      intro: "A reading shelf for publications, with room for the questions, methods, and evidence behind each paper.",
      image: "media/research.jpg",
      alt: "A pen rests on open research notebooks filled with diagrams and notes",
      caption: "At the research desk",
      essayTitle: "Where to enter a paper",
      essay: [
        "For a first reading, start with the question the authors wanted to answer. Then turn to a figure, passage, or observation that changed how they understood it.",
        "A short research note can make that route easier to follow. The citation and original paper let a reader take a closer look.",
      ],
      recordsTitle: "Selected publications",
      empty: "Personal publication details and links are being prepared.",
      fields: { authors: "Authors", venue: "Journal or conference", year: "Year", publicationType: "Publication type", doi: "DOI" },
      records: [],
    },
    work: {
      title: "Work experience",
      summary: "Professional roles explored through projects, decisions, and contributions.",
      intro: "A closer look at professional work through the problems a team faced and the decisions that shaped a project.",
      image: "media/work.jpg",
      alt: "Natural light falling across a studio workspace",
      caption: "A place to work",
      essayTitle: "The work behind a role",
      essay: [
        "A job title gives a project some context. The brief, an early sketch, or a decision made under a constraint can bring the actual work into view.",
        "A project story can also give credit where it belongs, distinguishing an individual contribution from what a team achieved together.",
      ],
      recordsTitle: "Roles & projects",
      empty: "Personal roles, employers, and project details are being prepared.",
      fields: { role: "Role", organization: "Organization", period: "Dates", team: "Team", contribution: "Contribution", outcome: "Outcome" },
      records: [],
    },
    volunteering: {
      title: "Volunteering",
      summary: "Community service through shared projects and the people involved.",
      intro: "Community work considered from the ground up, beginning with a local need and the people who came together around it.",
      image: "media/volunteering.jpg",
      alt: "Gloved hands caring for plants in a garden",
      caption: "Working in a garden",
      essayTitle: "Start with the community",
      essay: [
        "A useful account of service begins with the community’s priorities. Who identified the need, and what kind of help did they ask for?",
        "With that context, even a small task has a place in the larger effort. A reflection can record what participants learned and what the community chose to carry forward.",
      ],
      recordsTitle: "Service & involvement",
      empty: "Personal volunteering and community partnership details are being prepared.",
      fields: { initiative: "Initiative", organization: "Community partner", role: "Role", period: "Dates", contribution: "Contribution", reflection: "Reflection" },
      records: [],
    },
  },
};
