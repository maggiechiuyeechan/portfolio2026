import PresentationVideo from "../PresentationVideo";
export default function DemoDivider() {
  return (
    <div className="axm-task-type-demo" data-node-id="523:14025">
      <div className="axm-task-type-demo-recording">
        <PresentationVideo
          src="/anthropicxmaggie/video/custom-fields-task-type-demo.mp4"
          poster="/anthropicxmaggie/video/custom-fields-task-type-demo-poster.webp"
          aria-label="Custom Fields by Task Type demo"
          autoPlay
          muted
          playsInline
          loop
          preload="metadata"
        />
      </div>
    </div>
  );
}
