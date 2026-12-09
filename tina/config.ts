import { defineConfig } from "tinacms";

// Your hosting provider likely exposes this as an environment variable
const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

export default defineConfig({
  branch,
  // Get this from tina.io
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  // Get this from tina.io
  token: process.env.TINA_TOKEN,
  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  // Uncomment to allow cross-origin requests from non-localhost origins
  // during local development (e.g. GitHub Codespaces, Gitpod, Docker).
  // Use 'private' to allow all private-network IPs (WSL2, Docker, etc.)
  // server: {
  //   allowedOrigins: ['https://your-codespace.github.dev'],
  // },
  media: {
    tina: {
      mediaRoot: "",
      publicFolder: "public",
    },
  },
  // See docs on content modeling for more info on how to setup new content models: https://tina.io/docs/r/content-modelling-collections/
  schema: {
    collections: [
      {
        name: "project",
        label: "Projects",
        path: "content/projects",
        format: "md",
        fields: [
          {
            type: "string",
            name: "title",
            label: "Title",
            isTitle: true,
            required: true,
          },
          {
            type: "image",
            name: "image",
            label: "Project image",
            accept: "image",
            uploadDir: () => "projects",
          },
          { type: "string", name: "caseBrief", label: "Case brief" },
          { type: "string", name: "description", label: "Description" },
          { type: "string", name: "tags", label: "Tags", list: true },
          {
            type: "string",
            name: "BugReportsURL",
            label: "Bug Reports URL",
          },
          {
            type: "string",
            name: "TestCasesURL",
            label: "Test Cases URL",
          },
        ],
      },
      
      {
        name: "about",
        label: "about",
        path: "content",
        format: "md",
        match: {
          include: "about",
        },
        fields: [
          { type: "string", name: "githubUrl", label: "GitHub URL" },
          { type: "string", name: "linkedinUrl", label: "LinkedIn URL" },
          { type: "string", name: "email", label: "Email Address" },
          {
            type: "image",
            name: "cv",
            label: "CV / Resume",
            accept: "pdf",
            uploadDir: () => "about",
          },
        ],
      },
    ],
  },
});
