import type { CSSProperties } from "react";
import { pieces, projects, type Piece, type PieceId, type Project } from "../data/site";
import { useScene, useSceneZone } from "../lib/scene";
import { ArrowOut, ExpandIcon } from "./icons";
import { MetalLettering, words } from "./Lettering";
import { Pane } from "./Pane";

type Open = (id: PieceId) => void;

const headingMetal = { sky: "#fe7e3c", ground: "#e4201b", deep: "#2a0b10" };

function Art({ piece, row, onOpen }: { piece: Piece; row: number; onOpen: Open }) {
  const zone = useSceneZone<HTMLDivElement>(piece.scene);
  return (
    <div
      ref={zone}
      className="work-art"
      data-kind={piece.kind}
      style={{ "--row": row } as CSSProperties}
    >
      <button type="button" onClick={() => onOpen(piece.id)} aria-haspopup="dialog">
        <img
          src={piece.src}
          width={piece.width}
          height={piece.height}
          alt={piece.alt}
          loading="lazy"
          decoding="async"
        />
        <span className="expand">
          <ExpandIcon />
        </span>
        <span className="sr-only">Open full size</span>
      </button>
    </div>
  );
}

function ProjectRow({ project, onOpen }: { project: Project; onOpen: Open }) {
  const scene = useScene();
  const own = project.pieces.map((id) => pieces[id]);
  // the card wears the colour of whichever picture is on screen
  const active = own.find((piece) => piece.scene === scene) ?? own[0];
  const [first, ...rest] = own;

  return (
    <article className="work" data-side={project.side} aria-labelledby={project.id}>
      <Art piece={first} row={1} onOpen={onOpen} />
      <Pane
        className="work-card p-6 sm:p-8"
        tint={active.scene.tint}
        deep={active.scene.deep}
        style={{ "--rows": own.length } as CSSProperties}
      >
        <h3 id={project.id} className="letter text-[2.9rem] sm:text-[3.35rem]">
          {project.title}
        </h3>
        <p className="mt-4 text-lg leading-snug">{project.text}</p>
        <dl className="facts mt-6">
          <div>
            <dt>For</dt>
            <dd>
              <a className="link" href={project.client.href} target="_blank" rel="noreferrer">
                {project.client.name}
              </a>
            </dd>
          </div>
          <div>
            <dt>Posted</dt>
            <dd>{project.posted}</dd>
          </div>
          <div>
            <dt>Made</dt>
            <dd>{project.format}</dd>
          </div>
        </dl>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {project.posts.map((post) => (
            <a
              key={post.href}
              className="btn btn-solid flex-1 whitespace-nowrap"
              href={post.href}
              target="_blank"
              rel="noreferrer"
            >
              {post.label} <ArrowOut />
            </a>
          ))}
        </div>
      </Pane>
      {rest.map((piece, position) => (
        <Art key={piece.id} piece={piece} row={position + 2} onOpen={onOpen} />
      ))}
    </article>
  );
}

export function Work({ onOpen }: { onOpen: Open }) {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="mx-auto max-w-[1480px] px-[var(--gutter)] pt-28 lg:pt-44"
    >
      <h2 id="work-title">
        <span className="sr-only">Commissioned work</span>
        <MetalLettering word={words.commissioned} colors={headingMetal} />
      </h2>
      <p className="statement mt-8 max-w-[34ch] text-[1.45rem] sm:text-[1.9rem] lg:mt-10">
        Pictures developers <b>hired me</b> to draw. Open one to see it <b>full size</b>.
      </p>
      <div className="mt-16 grid gap-28 lg:mt-24 lg:gap-[34vh]">
        {projects.map((project) => (
          <ProjectRow key={project.id} project={project} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
}
