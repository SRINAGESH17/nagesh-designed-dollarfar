import PageHead from "../../../../site/PageHead";
import ToolList from "../../../../site/ToolList";

export default function ToolsPage() {
  return (
    <>
      <PageHead title="Free retirement tools">
        Pick the question you want answered. If you’re not sure, start with the
        first one and work down the list.
      </PageHead>
      <section className="s-sec">
        <div className="s-wrap">
          <h2 className="s-h2">What would you like to know?</h2>
          <ToolList />
        </div>
      </section>
    </>
  );
}
