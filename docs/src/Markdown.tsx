import { Component, Fragment, ReactNode } from "react";
import type { AnyComponent, Doc, Section } from "./types";

class StoryBoundary extends Component<{ name: string; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <p className="small">The story “{this.props.name}” could not be shown.</p>
    ) : (
      this.props.children
    );
  }
}

// Renders the HTML made from Markdown. A `::example{story="…"}` line becomes the real Storybook story.
export const Markdown = ({ html, doc }: { html: string; doc: Doc }) => {
  const parts = html.split(/<div data-example="([A-Za-z0-9_]+)"><\/div>/);

  return (
    <>
      {parts.map((part, index) => {
        if (index % 2 === 0) {
          return part.trim() === "" ? null : (
            // biome-ignore lint/security/noDangerouslySetInnerHtml: HTML built from the repo's own Markdown
            <div key={index} className="md" dangerouslySetInnerHTML={{ __html: part }} />
          );
        }
        const Story = doc.stories?.[part] as AnyComponent | undefined;
        return (
          <Fragment key={index}>
            {Story == null ? (
              <p className="small">
                No story named “{part}” in {doc.meta.stories}.stories.tsx.
              </p>
            ) : (
              <figure className="story">
                <div className="story-box">
                  <StoryBoundary name={part}>
                    <Story />
                  </StoryBoundary>
                </div>
                <figcaption>
                  Story <code>{part}</code> from <code>{doc.meta.stories}.stories.tsx</code>
                </figcaption>
              </figure>
            )}
          </Fragment>
        );
      })}
    </>
  );
};

// The Markdown subsections of a section: side by side when there are exactly two.
export const Subsections = ({ section, doc }: { section: Section | undefined; doc: Doc }) => {
  if (section == null || section.subsections.length === 0) {
    return null;
  }
  return (
    <div className={section.subsections.length === 2 ? "cols subs" : "subs"}>
      {section.subsections.map(sub => (
        <div key={sub.title}>
          <h3>{sub.title}</h3>
          <Markdown html={sub.html} doc={doc} />
        </div>
      ))}
    </div>
  );
};
