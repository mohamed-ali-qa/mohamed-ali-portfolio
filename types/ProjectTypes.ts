export type ProjectCardData = {
  id: string;
  title: string;
  image?: string | null;
  caseBrief?: string | null;
  description?: string | null;
  tags?: Array<string | null> | null;
  TestCasesURL?: string | null;
  BugReportsURL?: string | null;
};