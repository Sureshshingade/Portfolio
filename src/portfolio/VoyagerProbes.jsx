export default function VoyagerProbes({ labelsRef }) {
  return <div className="voyager-labels">
    {[1, 2].map((number, index) => <span key={number} className="voyager-marker-label" title={`Voyager ${number}`}
      ref={(element) => { labelsRef.current[index] = element; }}>V{number}</span>)}
  </div>;
}
