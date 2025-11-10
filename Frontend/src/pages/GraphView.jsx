import { useState, useEffect, useCallback, useRef } from "react";
import { graphAPI } from "../services/api";
import toast from "react-hot-toast";
import ForceGraph2D from "react-force-graph-2d";

const GraphView = () => {
  const [graphData, setGraphData] = useState({ nodes: [], links: [] });
  const [loading, setLoading] = useState(true);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
  const fgRef = useRef();

  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        width: Math.min(window.innerWidth - 100, 1200),
        height: Math.min(window.innerHeight - 200, 800),
      });
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  const fetchGraph = async () => {
    try {
      setLoading(true);
      const response = await graphAPI.getGraph();
      const data = response.data;

      const nodes = data.nodes.map((node) => ({
        id: node.id,
        name: node.username,
        popularity: node.popularityScore || 0,
      }));

      const links = [];
      data.nodes.forEach((node) => {
        if (node.Friends && node.Friends.length > 0) {
          node.Friends.forEach((friend) => {
            if (!links.find((l) => l.source === friend.id && l.target === node.id)) {
              links.push({ source: node.id, target: friend.id });
            }
          });
        }
      });

      setGraphData({ nodes, links });
    } catch (error) {
      toast.error("Failed to fetch graph data");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGraph();
  }, []);

  const handleNodeClick = useCallback((node) => {
    toast.success(`👤 ${node.name} (Popularity: ${node.popularity.toFixed(1)})`);
    const distance = 100;
    const distRatio = 1 + distance / Math.hypot(node.x, node.y, node.z);

    fgRef.current.cameraPosition(
      { x: node.x * distRatio, y: node.y * distRatio, z: node.z * distRatio },
      node,
      2000
    );
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12 text-center text-gray-600">
        <p className="text-lg font-medium animate-pulse">Loading network graph...</p>
      </div>
    );
  }

  return (
    <div
      className="container mx-auto px-4 py-10"
      style={{
        background: "linear-gradient(135deg, #f1f5f9, #e2e8f0)", // soft neutral background
        borderRadius: "16px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
      }}
    >
      {/* Header Section */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
          🌐 Social Network Graph
        </h1>
        <button
          onClick={fetchGraph}
          className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-2.5 rounded-lg shadow-md hover:opacity-90 transition-all"
        >
          Refresh Graph
        </button>
      </div>

      {/* Graph Section */}
      {graphData.nodes.length === 0 ? (
        <div className="text-center py-16 text-gray-500 italic">
          No graph data available
        </div>
      ) : (
        <div
          className="rounded-xl shadow-inner p-4 transition-all"
          style={{
            background: "radial-gradient(circle at center, #ffffff 0%, #f1f5f9 100%)",
            border: "1px solid #e2e8f0",
          }}
        >
          <ForceGraph2D
            ref={fgRef}
            graphData={graphData}
            width={dimensions.width}
            height={dimensions.height}
            backgroundColor="#f8fafc"
            nodeLabel={(node) => `${node.name}`}
            nodeCanvasObject={(node, ctx, globalScale) => {
              if (!isFinite(node.x) || !isFinite(node.y)) return;

              const label = node.name;
              const fontSize = 12 / globalScale;
              ctx.font = `${fontSize}px 'Poppins', sans-serif`;

              const radius = 8 + (node.popularity || 0) * 2;

              // Dynamic color based on popularity
              const popularityColor =
                node.popularity > 7
                  ? "rgba(236, 72, 153, 0.9)" // pink
                  : node.popularity > 3
                  ? "rgba(59, 130, 246, 0.9)" // blue
                  : "rgba(34, 197, 94, 0.9)"; // green

              const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, radius * 1.8);
              gradient.addColorStop(0, popularityColor);
              gradient.addColorStop(0.6, "rgba(255,255,255,0.5)");
              gradient.addColorStop(1, "rgba(255,255,255,0)");

              ctx.beginPath();
              ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI);
              ctx.fillStyle = gradient;
              ctx.fill();

              // Outline
              ctx.lineWidth = 1;
              ctx.strokeStyle = "rgba(148, 163, 184, 0.8)";
              ctx.stroke();

              // Label text
              ctx.fillStyle = "#334155";
              ctx.textAlign = "center";
              ctx.textBaseline = "top";
              ctx.fillText(label, node.x, node.y + radius + 4);
            }}
            linkColor={() => "rgba(100, 116, 139, 0.2)"}
            linkWidth={1.1}
            linkDirectionalParticles={3}
            linkDirectionalParticleSpeed={0.003}
            linkDirectionalParticleWidth={1}
            cooldownTicks={100}
            onNodeClick={handleNodeClick}
          />

          {/* Stats Footer */}
          <div className="mt-6 text-center text-sm text-slate-600">
            <p>
              <strong>{graphData.nodes.length}</strong> Nodes |{" "}
              <strong>{graphData.links.length}</strong> Links
            </p>
            <p className="mt-1 text-slate-500 italic">
              Click on a node to focus & view details
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default GraphView;
