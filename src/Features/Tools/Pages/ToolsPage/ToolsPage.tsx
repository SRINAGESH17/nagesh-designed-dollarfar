import PageHead from "../../../../site/PageHead";
import ToolTiles from "../../../../site/ToolTiles";

export default function ToolsPage() {
  return (
    <>
      <PageHead title="Free retirement tools">
        Pick the question you want answered. If you’re not sure, start with the
        first one and work down the list.
      </PageHead>
      <section className="s-sec">
        <div className="s-wrap">
          <h2 className="s-h2 h-head">What would you like to know?</h2>
          <ToolTiles />
        </div>
      </section>
    </>
  );
}
